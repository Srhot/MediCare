class AddSpecializationToUsers < ActiveRecord::Migration[8.1]
  def change
    add_column :users, :specialization, :string
  end
end
