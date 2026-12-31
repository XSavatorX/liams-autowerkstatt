# Erzeugt LiamsAutowerkstatt.xcodeproj neu (nur nötig, wenn Dateien dazukommen): ruby projekt.rb
require 'xcodeproj'
Dir.chdir(__dir__)
p = Xcodeproj::Project.new('LiamsAutowerkstatt.xcodeproj')
t = p.new_target(:application, 'LiamsAutowerkstatt', :ios, '16.0', nil, :swift)
g = p.main_group.new_group('App', 'App')
t.add_file_references(%w[WerkstattApp.swift SpielController.swift].map { |f| g.new_file(f) })
t.add_resources([g.new_file('Assets.xcassets'), g.new_file('PrivacyInfo.xcprivacy'), g.new_group('Spiel', 'Spiel').new_file('index.html')])
g.new_file('Info.plist')
t.build_configurations.each do |c|
  c.build_settings.merge!(
    'PRODUCT_BUNDLE_IDENTIFIER' => 'de.beispiel.autowerkstatt', 'PRODUCT_NAME' => '$(TARGET_NAME)',
    'MARKETING_VERSION' => '1.0', 'CURRENT_PROJECT_VERSION' => '1', 'SWIFT_VERSION' => '5.0',
    'GENERATE_INFOPLIST_FILE' => 'YES', 'INFOPLIST_FILE' => 'App/Info.plist',
    'INFOPLIST_KEY_CFBundleDisplayName' => 'Autowerkstatt', 'INFOPLIST_KEY_LSApplicationCategoryType' => 'public.app-category.games',
    'INFOPLIST_KEY_UIStatusBarHidden' => 'YES', 'INFOPLIST_KEY_UIRequiresFullScreen' => 'YES',
    'INFOPLIST_KEY_UISupportedInterfaceOrientations_iPhone' => 'UIInterfaceOrientationPortrait UIInterfaceOrientationLandscapeLeft UIInterfaceOrientationLandscapeRight',
    'INFOPLIST_KEY_UISupportedInterfaceOrientations_iPad' => 'UIInterfaceOrientationPortrait UIInterfaceOrientationPortraitUpsideDown UIInterfaceOrientationLandscapeLeft UIInterfaceOrientationLandscapeRight',
    'ASSETCATALOG_COMPILER_APPICON_NAME' => 'AppIcon', 'TARGETED_DEVICE_FAMILY' => '1,2', 'CODE_SIGN_STYLE' => 'Automatic', 'DEVELOPMENT_LANGUAGE' => 'de')
end
p.root_object.development_region = 'de'
p.root_object.known_regions = %w[de Base]
p.save
s = Xcodeproj::XCScheme.new
s.add_build_target(t); s.set_launch_target(t)
s.save_as(p.path, 'LiamsAutowerkstatt', true)
