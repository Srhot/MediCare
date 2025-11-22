# This file should ensure the existence of records required to run the application in every environment (production,
# development, test). The code here should be idempotent so that it can be executed at any point in every environment.
# The data can then be loaded with the bin/rails db:seed command (or created alongside the database with db:setup).

require 'faker'

puts "Seeding database..."

# Clear existing data
puts "Clearing existing data..."
Appointment.destroy_all
Response.destroy_all
Survey.destroy_all
ScaleItem.destroy_all
Scale.destroy_all
User.destroy_all

# Create Users
puts "Creating users..."
researcher = User.create!(
  email: 'researcher@example.com',
  name: 'Dr. Sarah Johnson',
  role: 'researcher',
  password: 'Password123!',
  password_confirmation: 'Password123!'
)

doctor = User.create!(
  email: 'doctor@example.com',
  name: 'Dr. Michael Chen',
  role: 'doctor',
  specialization: 'Cardiology',
  password: 'Password123!',
  password_confirmation: 'Password123!'
)

patient_robert = User.create!(
  name: "Robert Brown",
  email: "robert.brown@example.com",
  password: "password",
  role: "patient",
  password_confirmation: "password"
)

patient_emily = User.create!(
  name: "Emily Clark",
  email: "emily.clark@example.com",
  password: "password",
  role: "patient",
  password_confirmation: "password"
)

patient_michael = User.create!(
  name: "Michael Scott",
  email: "michael.scott@example.com",
  password: "password",
  role: "patient",
  password_confirmation: "password"
)

# More Doctors
dr_house = User.create!(
  name: "Dr. Gregory House",
  email: "house@hospital.com",
  password: "password",
  role: "doctor",
  specialization: "Diagnostic Medicine",
  password_confirmation: "password"
)

patient = User.create!(
  email: 'patient@example.com',
  name: 'John Doe',
  role: 'patient',
  password: 'Password123!',
  password_confirmation: 'Password123!'
)

admin = User.create!(
  email: 'admin@example.com',
  name: 'Admin User',
  role: 'admin',
  password: 'Password123!',
  password_confirmation: 'Password123!'
)

puts "Created #{User.count} users"

# Create Scales
puts "Creating scales..."

# Scale 1: Beck Depression Inventory
beck_scale = Scale.create!(
  title: 'Beck Depression Inventory (BDI)',
  description: 'The Beck Depression Inventory is a 21-question multiple-choice self-report inventory for measuring the severity of depression.',
  category: 'psychological',
  user: researcher,
  published: true,
  version: '1.0'
)

# Scale 2: Pain Assessment Scale
pain_scale = Scale.create!(
  title: 'Pain Assessment Scale',
  description: 'A comprehensive scale for assessing pain intensity and its impact on daily activities.',
  category: 'medical',
  user: doctor,
  published: true,
  version: '1.0'
)

# Scale 3: Stress Level Scale
stress_scale = Scale.create!(
  title: 'Perceived Stress Scale',
  description: 'The Perceived Stress Scale (PSS) is a classic stress assessment instrument used to measure the degree of stress in one\'s life.',
  category: 'behavioral',
  user: researcher,
  published: false,
  version: '1.0'
)

puts "Created #{Scale.count} scales"

# Create Scale Items for Beck Depression Inventory
puts "Creating scale items for Beck Depression Inventory..."
beck_questions = [
  "Sadness: I do not feel sad / I feel sad / I am sad all the time and can't snap out of it / I am so sad or unhappy that I can't stand it",
  "Pessimism: I am not particularly discouraged about the future / I feel discouraged about the future / I feel I have nothing to look forward to / I feel that the future is hopeless and that things cannot improve",
  "Past Failure: I do not feel like a failure / I feel I have failed more than the average person / As I look back on my life, all I can see is a lot of failures / I feel I am a complete failure as a person",
  "Loss of Pleasure: I get as much pleasure as I ever did from the things I enjoy / I don't enjoy things the way I used to / I get very little pleasure from the things I used to enjoy / I can't get any pleasure from the things I used to enjoy",
  "Guilty Feelings: I don't feel particularly guilty / I feel guilty a good part of the time / I feel quite guilty most of the time / I feel guilty all of the time",
  "Punishment Feelings: I don't feel I am being punished / I feel I may be punished / I expect to be punished / I feel I am being punished",
  "Self-Dislike: I feel the same about myself as ever / I have lost confidence in myself / I am disappointed in myself / I dislike myself",
  "Self-Criticalness: I don't criticize or blame myself more than usual / I am more critical of myself than I used to be / I criticize myself for all of my faults / I blame myself for everything bad that happens",
  "Suicidal Thoughts: I don't have any thoughts of killing myself / I have thoughts of killing myself, but I would not carry them out / I would like to kill myself / I would kill myself if I had the chance",
  "Crying: I don't cry any more than usual / I cry more now than I used to / I cry all the time now / I used to be able to cry, but now I can't cry even though I want to"
]

beck_questions.each_with_index do |question, index|
  ScaleItem.create!(
    scale: beck_scale,
    question_text: question,
    item_type: 'multiple_choice',
    options: { choices: [ '0 - Not at all', '1 - Slightly', '2 - Moderately', '3 - Severely' ] },
    order_position: index + 1
  )
end

# Create Scale Items for Pain Assessment Scale
puts "Creating scale items for Pain Assessment Scale..."
pain_questions = [
  "How would you rate your pain right now?",
  "How would you rate your pain at its worst in the last 24 hours?",
  "How would you rate your pain at its best in the last 24 hours?",
  "How much does pain interfere with your daily activities?",
  "How much does pain interfere with your sleep?",
  "How much does pain interfere with your mood?",
  "How often do you experience pain?",
  "What is the location of your pain?",
  "How long have you been experiencing this pain?",
  "Does anything make your pain better or worse?"
]

pain_questions.each_with_index do |question, index|
  item_type = case index
  when 0..2 then 'likert'
  when 3..6 then 'likert'
  when 7..9 then 'open_ended'
  else 'likert'
  end

  ScaleItem.create!(
    scale: pain_scale,
    question_text: question,
    item_type: item_type,
    options: item_type == 'likert' ? { scale: '0-10' } : {},
    order_position: index + 1
  )
end

# Create Scale Items for Stress Level Scale
puts "Creating scale items for Stress Level Scale..."
stress_questions = [
  "In the last month, how often have you been upset because of something that happened unexpectedly?",
  "In the last month, how often have you felt that you were unable to control the important things in your life?",
  "In the last month, how often have you felt nervous and stressed?",
  "In the last month, how often have you felt confident about your ability to handle your personal problems?",
  "In the last month, how often have you felt that things were going your way?",
  "In the last month, how often have you found that you could not cope with all the things that you had to do?",
  "In the last month, how often have you been able to control irritations in your life?",
  "In the last month, how often have you felt that you were on top of things?"
]

stress_questions.each_with_index do |question, index|
  ScaleItem.create!(
    scale: stress_scale,
    question_text: question,
    item_type: 'multiple_choice',
    options: { choices: [ 'Never', 'Almost Never', 'Sometimes', 'Fairly Often', 'Very Often' ] },
    order_position: index + 1
  )
end

puts "Created #{ScaleItem.count} scale items"

# Create Surveys
puts "Creating surveys..."

beck_survey = Survey.create!(
  title: 'Depression Research Study 2025',
  scale: beck_scale,
  user: researcher,
  status: 'active',
  start_date: Date.today - 30.days,
  end_date: Date.today + 30.days,
  participant_count: 0
)

pain_survey = Survey.create!(
  title: 'Chronic Pain Assessment Study',
  scale: pain_scale,
  user: doctor,
  status: 'active',
  start_date: Date.today - 15.days,
  end_date: Date.today + 45.days,
  participant_count: 0
)

puts "Created #{Survey.count} surveys"

# Create Responses for Beck Survey
puts "Creating responses for Beck survey..."

10.times do |i|
  response_data = {}
  beck_scale.scale_items.each do |item|
    response_data["item_#{item.id}"] = rand(0..3)
  end

  Response.create!(
    survey: beck_survey,
    participant_name: Faker::Name.name,
    participant_age: rand(18..75),
    participant_gender: [ 'male', 'female', 'other', 'prefer_not_to_say' ].sample,
    response_data: response_data,
    completed: true,
    completed_at: Faker::Time.between(from: 30.days.ago, to: Time.now)
  )
end

# Update participant count
beck_survey.update!(participant_count: beck_survey.responses.completed.count)

puts "Created #{Response.count} responses"

puts "Seeding complete!"
puts "=" * 50
puts "Summary:"
puts "Users: #{User.count}"
puts "Scales: #{Scale.count}"
puts "Scale Items: #{ScaleItem.count}"
puts "Surveys: #{Survey.count}"
puts "Responses: #{Response.count}"
puts "=" * 50
