Rails.application.routes.draw do
  # Define your application routes per the DSL in https://guides.rubyonrails.org/routing.html

  # Reveal health status on /up that returns 200 if the app boots with no exceptions, otherwise 500.
  # Can be used by load balancers and uptime monitors to verify that the app is live.
  get "up" => "rails/health#show", as: :rails_health_check

  # API routes
  namespace :api do
    namespace :v1 do
      # Authentication routes
      post 'auth/login', to: 'auth#login'
      post 'auth/refresh', to: 'auth#refresh'

      # Users routes
      resources :users, only: [:index, :show, :create, :update, :destroy]

      # Scales routes with nested scale_items
      resources :scales, only: [:index, :show, :create, :update, :destroy] do
        get 'scale_items', to: 'scales#scale_items'
      end

      # Scale Items routes
      resources :scale_items, only: [:index, :show, :create, :update, :destroy]

      # Surveys routes with custom action
      resources :surveys, only: [:index, :show, :create, :update, :destroy] do
        member do
          post 'activate'
        end
        # Nested statistics route
        get 'responses/statistics', to: 'responses#statistics', on: :member
      end

      # Responses routes
      resources :responses, only: [:index, :show, :create]
    end
  end

  # Defines the root path route ("/")
  # root "posts#index"
end
