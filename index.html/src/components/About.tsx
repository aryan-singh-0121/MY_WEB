import { ImageWithFallback } from './figma/ImageWithFallback';

export function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-gray-900">About Me</h2>
            <div className="space-y-4 text-gray-600">
              <p>
                I'm a passionate developer and designer with a keen eye for detail and a love for creating
                exceptional digital experiences. With several years of experience in web development, I
                specialize in building responsive, user-friendly applications.
              </p>
              <p>
                My journey in tech started with a curiosity about how things work, which evolved into a
                full-fledged career in software development. I'm constantly learning and staying up-to-date
                with the latest technologies and best practices.
              </p>
              <p>
                When I'm not coding, you can find me exploring new design trends, contributing to open-source
                projects, or sharing knowledge with the developer community.
              </p>
            </div>
          </div>
          
          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1746021375246-7dc8ab0583f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b3Jrc3BhY2V8ZW58MXx8fHwxNzY0NzE3NDA2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Professional workspace"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-64 h-64 bg-blue-100 rounded-2xl -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
