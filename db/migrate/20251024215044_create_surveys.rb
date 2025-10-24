class CreateSurveys < ActiveRecord::Migration[8.1]
  def change
    create_table :surveys do |t|
      t.string :title, null: false
      t.references :scale, null: false, foreign_key: true
      t.references :user, null: false, foreign_key: true
      t.string :status, default: 'draft', null: false
      t.date :start_date
      t.date :end_date
      t.integer :participant_count, default: 0

      t.timestamps
    end
  end
end
