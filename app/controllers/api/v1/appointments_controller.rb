module Api
  module V1
    class AppointmentsController < ApplicationController
      before_action :set_appointment, only: [ :show, :update, :destroy ]

      # GET /api/v1/appointments
      def index
        @appointments = Appointment.includes(:doctor, :patient)
                                   .page(params[:page])
                                   .per(params[:per_page] || 25)

        if params[:doctor_id]
          @appointments = @appointments.where(doctor_id: params[:doctor_id])
        end

        if params[:patient_id]
          @appointments = @appointments.where(patient_id: params[:patient_id])
        end

        if params[:date]
          date = Date.parse(params[:date])
          @appointments = @appointments.where(start_time: date.beginning_of_day..date.end_of_day)
        end

        render json: @appointments, include: [ :doctor, :patient ], status: :ok
      end

      # GET /api/v1/appointments/:id
      def show
        render json: @appointment, include: [ :doctor, :patient ], status: :ok
      end

      # POST /api/v1/appointments
      def create
        @appointment = Appointment.new(appointment_params)
        @appointment.status = "pending" if @appointment.status.blank?

        if @appointment.save
          render json: @appointment, status: :created
        else
          render json: { errors: @appointment.errors.full_messages }, status: :unprocessable_entity
        end
      end

      # PATCH/PUT /api/v1/appointments/:id
      def update
        if @appointment.update(appointment_params)
          render json: @appointment, status: :ok
        else
          render json: { errors: @appointment.errors.full_messages }, status: :unprocessable_entity
        end
      end

      # DELETE /api/v1/appointments/:id
      def destroy
        @appointment.destroy
        head :no_content
      end

      private

      def set_appointment
        @appointment = Appointment.find(params[:id])
      rescue ActiveRecord::RecordNotFound
        render json: { error: "Appointment not found" }, status: :not_found
      end

      def appointment_params
        params.require(:appointment).permit(:doctor_id, :patient_id, :start_time, :end_time, :status, :reason)
      end
    end
  end
end
