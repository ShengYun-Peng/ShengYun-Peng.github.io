# Run with Ruby and cwebp (libwebp) when adding cover images or headshots.
require "fileutils"
require "yaml"

Dir.chdir(File.expand_path("..", __dir__))

def preview(source, width)
  target = "images/previews/#{width}/#{File.basename(source, '.*')}.webp"
  return if File.exist?(target) && File.mtime(target) >= File.mtime(source)
  FileUtils.mkdir_p(File.dirname(target))
  system("cwebp", "-quiet", "-q", "86", "-m", "5", "-resize", width.to_s, "0",
         source, "-o", target, exception: true)
end

papers = Dir["_posts/papers/20*.md"].map do |path|
  YAML.safe_load(File.read(path).split(/^---\s*$/, 3)[1])
end
papers.filter_map { |paper| paper["image"] }.uniq.each do |image|
  next unless image.match?(/\.(png|jpe?g)$/i)
  [640, 1024].each { |width| preview(image.delete_prefix("/"), width) }
end

people = YAML.safe_load_file("_data/people.yaml")
papers.flat_map { |paper| paper["authors"] }.uniq.each do |author|
  photo = people.dig(author, "picture")
  next unless photo&.match?(/\.(png|jpe?g)$/i)
  source = "images/people/#{photo}"
  preview(source, 160) if File.size(source) > 20_000
end
