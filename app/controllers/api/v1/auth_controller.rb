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
              role: @user.role,
              specialization: @user.specialization
            }
          }, status: :ok
        else
          render json: { error: 'Invalid email or password' }, status: :unauthorized
        end
      end

      def refresh
        token = JsonWebToken.encode(user_id: @current_user.id)
        render json: {
          token: token,
          exp: 24.hours.from_now.strftime("%m-%d-%Y %H:%M")
        }, status: :ok
      end

      # GET /api/v1/auth/me
      def me
        render json: {
          id: @current_user.id,
          name: @current_user.name,
          email: @current_user.email,
          role: @current_user.role,
          specialization: @current_user.specialization
        }, status: :ok
      end

      # POST /api/v1/auth/logout
      def logout
        # JWT is stateless, so we just return success
        # Client should remove the token from storage
        render json: { message: 'Logged out successfully' }, status: :ok
      end
    end
  end
end
