module Api
  module V1
    class AuthController < ApplicationController
      skip_before_action :authenticate_request, only: [:login]

      def login
        @user = User.find_by(email: params[:email])
        if @user&.authenticate(params[:password])
          token = JsonWebToken.encode(user_id: @user.id)
          render json: {
            token: token,
            exp: 24.hours.from_now.strftime("%m-%d-%Y %H:%M"),
            user: {
              id: @user.id,
              email: @user.email,
              name: @user.name,
              role: @user.role
            }
          }, status: :ok
        else
          render json: { error: 'Invalid email or password' }, status: :unauthorized
        end
      end

      def refresh
        token = JsonWebToken.encode(user_id: current_user.id)
        render json: {
          token: token,
          exp: 24.hours.from_now.strftime("%m-%d-%Y %H:%M")
        }, status: :ok
      end
    end
  end
end
