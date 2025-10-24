module Api
  module V1
    class ScalesController < ApplicationController
      before_action :set_scale, only: [:show, :update, :destroy, :scale_items]

      # GET /api/v1/scales
      def index
        @scales = Scale.includes(:user).page(params[:page]).per(params[:per_page] || 25)

        # Optional filtering
        @scales = @scales.published if params[:published] == 'true'
        @scales = @scales.by_category(params[:category]) if params[:category].present?

        render json: @scales, status: :ok
      end

      # GET /api/v1/scales/:id
      def show
        render json: @scale, include: [:user, :scale_items], status: :ok
      end

      # POST /api/v1/scales
      def create
        @scale = Scale.new(scale_params)

        if @scale.save
          render json: @scale, status: :created
        else
          render json: { errors: @scale.errors.full_messages }, status: :unprocessable_entity
        end
      end

      # PATCH/PUT /api/v1/scales/:id
      def update
        if @scale.update(scale_params)
          render json: @scale, status: :ok
        else
          render json: { errors: @scale.errors.full_messages }, status: :unprocessable_entity
        end
      end

      # DELETE /api/v1/scales/:id
      def destroy
        @scale.destroy
        head :no_content
      end

      # GET /api/v1/scales/:scale_id/scale_items
      def scale_items
        @scale_items = @scale.scale_items
        render json: @scale_items, status: :ok
      end

      private

      def set_scale
        @scale = Scale.find(params[:id] || params[:scale_id])
      rescue ActiveRecord::RecordNotFound
        render json: { error: 'Scale not found' }, status: :not_found
      end

      def scale_params
        params.require(:scale).permit(:title, :description, :category, :user_id, :published, :version)
      end
    end
  end
end
