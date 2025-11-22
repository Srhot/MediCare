class CreateDoctorAvailabilities < ActiveRecord::Migration[7.0]
  def change
    create_table :doctor_availabilities do |t|
      t.references :doctor, null: false, foreign_key: { to_table: :users }
      t.date :date, null: false
      t.time :start_time, null: false
      t.time :end_time, null: false
      t.boolean :available, default: true, null: false
      t.timestamps
    end
    add_index :doctor_availabilities, [:doctor_id, :date, :start_time, :end_time], unique: true, name: 'index_doctor_availabilities_on_unique_slot'
  end
end
