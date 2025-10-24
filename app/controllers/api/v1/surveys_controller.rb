module Api
  module V1
    class SurveysController < ApplicationController
      before_action :set_survey, only: [:show, :update, :destroy, :activate]

      # GET /api/v1/surveys
      def index
        @surveys = Survey.includes(:scale, :user).page(params[:page]).per(params[:per_page] || 25)

        # Optional filtering by status
        @surveys = @surveys.active if params[:status] == 'active'
        @surveys = @surveys.draft if params[:status] == 'draft'
        @surveys = @surveys.closed if params[:status] == 'closed'

        render json: @surveys, status: :ok
      end

      # GET /api/v1/surveys/:id
      def show
        render json: @survey, include: [:scale, :user, :responses], status: :ok
      end

      # POST /api/v1/surveys
      def create
        @survey = Survey.new(survey_params)

        if @survey.save
          render json: @survey, status: :created
        else
          render json: { errors: @survey.errors.full_messages }, status: :unprocessable_entity
        end
      end

      # PATCH/PUT /api/v1/surveys/:id
      def update
        if @survey.update(survey_params)
          render json: @survey, status: :ok
        else
          render json: { errors: @survey.errors.full_messages }, status: :unprocessable_entity
        end
      end

      # DELETE /api/v1/surveys/:id
      def destroy
        @survey.destroy
        head :no_content
      end

      # POST /api/v1/surveys/:id/activate
      def activate
        if @survey.activate!
          render json: { message: 'Survey activated successfully', survey: @survey }, status: :ok
        else
          render json: { errors: @survey.errors.full_messages }, status: :unprocessable_entity
        end
      end

      private

      def set_survey
        @survey = Survey.find(params[:id])
      rescue ActiveRecord::RecordNotFound
        render json: { error: 'Survey not found' }, status: :not_found
      end

      def survey_params
        params.require(:survey).permit(:title, :scale_id, :user_id, :status, :start_date, :end_date, :participant_count)
      end
    end
  end
end
