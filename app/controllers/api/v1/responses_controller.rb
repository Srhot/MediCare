module Api
  module V1
    class ResponsesController < ApplicationController
      before_action :set_response, only: [:show]

      # GET /api/v1/responses
      def index
        @responses = Response.includes(:survey).page(params[:page]).per(params[:per_page] || 25)

        # Optional filtering
        @responses = @responses.completed if params[:completed] == 'true'
        @responses = @responses.incomplete if params[:completed] == 'false'

        render json: @responses, status: :ok
      end

      # GET /api/v1/responses/:id
      def show
        render json: @response, include: :survey, status: :ok
      end

      # POST /api/v1/responses
      def create
        @response = Response.new(response_params)

        if @response.save
          # Increment participant count if response is completed
          if @response.completed?
            @response.survey.increment!(:participant_count)
          end
          render json: @response, status: :created
        else
          render json: { errors: @response.errors.full_messages }, status: :unprocessable_entity
        end
      end

      # GET /api/v1/surveys/:survey_id/responses/statistics
      def statistics
        survey = Survey.find(params[:survey_id])
        responses = survey.responses.completed

        stats = {
          survey_id: survey.id,
          survey_title: survey.title,
          total_responses: responses.count,
          completion_rate: calculate_completion_rate(survey),
          average_age: responses.average(:participant_age)&.round(2),
          gender_distribution: responses.group(:participant_gender).count,
          responses_by_date: responses.group_by_day(:created_at).count
        }

        render json: stats, status: :ok
      rescue ActiveRecord::RecordNotFound
        render json: { error: 'Survey not found' }, status: :not_found
      end

      private

      def set_response
        @response = Response.find(params[:id])
      rescue ActiveRecord::RecordNotFound
        render json: { error: 'Response not found' }, status: :not_found
      end

      def response_params
        params.require(:response).permit(
          :survey_id,
          :participant_name,
          :participant_age,
          :participant_gender,
          :completed,
          :completed_at,
          response_data: {}
        )
      end

      def calculate_completion_rate(survey)
        total = survey.responses.count
        return 0 if total.zero?

        completed = survey.responses.completed.count
        ((completed.to_f / total) * 100).round(2)
      end
    end
  end
end
