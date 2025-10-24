module Api
  module V1
    class ScaleItemsController < ApplicationController
      before_action :set_scale_item, only: [:show, :update, :destroy]

      # GET /api/v1/scale_items
      def index
        @scale_items = ScaleItem.includes(:scale).page(params[:page]).per(params[:per_page] || 25)
        render json: @scale_items, status: :ok
      end

      # GET /api/v1/scale_items/:id
      def show
        render json: @scale_item, include: :scale, status: :ok
      end

      # POST /api/v1/scale_items
      def create
        @scale_item = ScaleItem.new(scale_item_params)

        if @scale_item.save
          render json: @scale_item, status: :created
        else
          render json: { errors: @scale_item.errors.full_messages }, status: :unprocessable_entity
        end
      end

      # PATCH/PUT /api/v1/scale_items/:id
      def update
        if @scale_item.update(scale_item_params)
          render json: @scale_item, status: :ok
        else
          render json: { errors: @scale_item.errors.full_messages }, status: :unprocessable_entity
        end
      end

      # DELETE /api/v1/scale_items/:id
      def destroy
        @scale_item.destroy
        head :no_content
      end

      private

      def set_scale_item
        @scale_item = ScaleItem.find(params[:id])
      rescue ActiveRecord::RecordNotFound
        render json: { error: 'Scale item not found' }, status: :not_found
      end

      def scale_item_params
        params.require(:scale_item).permit(:scale_id, :question_text, :item_type, :order_position, options: {})
      end
    end
  end
end
