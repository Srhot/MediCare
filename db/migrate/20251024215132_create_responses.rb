class CreateResponses < ActiveRecord::Migration[8.1]
  def change
    create_table :responses do |t|
      t.references :survey, null: false, foreign_key: true
      t.string :participant_name
      t.integer :participant_age
      t.string :participant_gender
      t.jsonb :response_data, null: false, default: {}
      t.boolean :completed, default: false, null: false
      t.datetime :completed_at

      t.timestamps
    end
  end
end
