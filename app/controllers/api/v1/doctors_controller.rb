module Api
  module V1
    class DoctorsController < ApplicationController
      # GET /api/v1/doctors/available
      def available
        # In a real scenario, we would check availability against appointments.
        # For now, we return all users with role 'doctor'.
        @doctors = User.where(role: "doctor")

        if params[:specialization]
          @doctors = @doctors.where(specialization: params[:specialization])
        end

        render json: @doctors, status: :ok
      end
    # GET /api/v1/doctors/:doctor_id/patients
    def patients
      # Only the doctor themselves or an admin can view the list
      unless current_user.id == params[:doctor_id].to_i || current_user.role == 'admin'
        render json: { error: 'Unauthorized' }, status: :forbidden and return
      end
      patients = User.joins(:appointments).where(appointments: { doctor_id: params[:doctor_id] }).distinct
      render json: patients.as_json(only: [:id, :name, :email]), status: :ok
    end

    end
  end
end
