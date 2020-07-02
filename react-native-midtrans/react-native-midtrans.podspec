require "json"

package = JSON.parse(File.read(File.join(__dir__, "package.json")))

Pod::Spec.new do |s|
  s.name         = "react-native-midtrans"
  s.version      = package["version"]
  s.summary      = package["description"]
  s.description  = package["description"] + ". Apple want me to include an extra sentence. "
  s.homepage     = "https://www.damogoapp.com"
  s.source = {:git => "."}
  # brief license entry:
  # optional - use expanded license entry instead:
  # s.license    = { :type => "MIT", :file => "LICENSE" }
  s.authors      = { package["author"]["name"] => package["author"]["email"] }
  s.platforms    = { :ios => "9.0" }

  s.source_files = "ios/**/*.{h,c,m,swift}"
  s.requires_arc = true

  s.dependency "React"
  s.dependency "MidtransCoreKit"
  s.dependency "MidtransKit"
end

