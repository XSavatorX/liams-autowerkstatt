# Erzeugt das Testprojekt: ruby projekt.rb
require 'xcodeproj'
Dir.chdir(__dir__)
p = Xcodeproj::Project.new('TonTest.xcodeproj')
a = p.new_target(:application, 'Huelle', :ios, '16.4', nil, :swift)
t = p.new_target(:ui_test_bundle, 'TonTest', :ios, '16.4', nil, :swift)
a.add_file_references([p.main_group.new_file('Huelle.swift')]); t.add_file_references([p.main_group.new_file('TonTest.swift')]); t.add_dependency(a)
[a, t].each { |z| z.build_configurations.each { |c| c.build_settings.merge!('PRODUCT_BUNDLE_IDENTIFIER' => "de.beispiel.#{z.name.downcase}", 'PRODUCT_NAME' => '$(TARGET_NAME)', 'GENERATE_INFOPLIST_FILE' => 'YES', 'SWIFT_VERSION' => '5.0') } }
t.build_configurations.each { |c| c.build_settings['TEST_TARGET_NAME'] = 'Huelle' }
p.save
s = Xcodeproj::XCScheme.new
s.add_build_target(a); s.add_test_target(t); s.set_launch_target(a)
s.save_as(p.path, 'TonTest', true)
