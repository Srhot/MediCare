class ApplicationController < ActionController::API
  include JsonWebTokenConcern

  # Skip JWT authentication for public endpoints
  skip_before_action :authenticate_request, if: :public_endpoint?

  private

  def public_endpoint?
    # Health check
    return true if request.path == '/up'

    # Public read-only endpoints (no auth needed for GET)
    return true if request.get? && request.path.match?(/^\/api\/v1\/(users|scales|surveys|responses)/)

    false
  end
end
