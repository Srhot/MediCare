module Api
  module V1
    class DoctorAvailabilitiesController < ApplicationController
      before_action :authenticate_user!

      # GET /api/v1/doctors/:doctor_id/availabilities?date=YYYY-MM-DD
      def index
        doctor = User.find(params[:doctor_id])
        date = params[:date]
        availabilities = DoctorAvailability.where(doctor: doctor, date: date)
        render json: availabilities.as_json(only: [:id, :date, :start_time, :end_time, :available])
      end
    end
  end
end
