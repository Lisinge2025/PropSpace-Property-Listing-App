import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-primary text-on-primary mt-xl">
      <div className="w-full py-xl px-gutter max-w-container-max mx-auto flex flex-col md:flex-row justify-between items-start gap-xl">
        <div className="max-w-xs">
          <span className="font-heading text-headline-md font-bold text-on-primary block mb-md">PropSpace</span>
          <p className="text-on-primary-container font-body text-body-md mb-lg leading-relaxed">
            Setting the standard in real estate with premium technology and institutional stability.
            Academic property listing project maintained by Lisinge Mokake Musonge.
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-xl">
          <div className="flex flex-col gap-sm">
            <h4 className="font-body text-label-md text-secondary-fixed mb-xs">Services</h4>
            <Link className="text-on-primary-container hover:text-on-primary transition-colors font-body text-body-md" to="/">Property Search</Link>
            <a className="text-on-primary-container hover:text-on-primary transition-colors font-body text-body-md" href="#">Mortgage Advice</a>
            <a className="text-on-primary-container hover:text-on-primary transition-colors font-body text-body-md" href="#">Agent Connect</a>
          </div>
          <div className="flex flex-col gap-sm">
            <h4 className="font-body text-label-md text-secondary-fixed mb-xs">Company</h4>
            <a className="text-on-primary-container hover:text-on-primary transition-colors font-body text-body-md" href="#">About Us</a>
            <a className="text-on-primary-container hover:text-on-primary transition-colors font-body text-body-md" href="#">Terms of Service</a>
            <a className="text-on-primary-container hover:text-on-primary transition-colors font-body text-body-md" href="#">Privacy Policy</a>
          </div>
          <div className="flex flex-col gap-sm col-span-2 sm:col-span-1">
            <h4 className="font-body text-label-md text-secondary-fixed mb-xs">Support</h4>
            <a className="text-on-primary-container hover:text-on-primary transition-colors font-body text-body-md" href="#">Contact Support</a>
            <a className="text-on-primary-container hover:text-on-primary transition-colors font-body text-body-md" href="#">Help Center</a>
            <a className="text-on-primary-container hover:text-on-primary transition-colors font-body text-body-md" href="#">Safety Portal</a>
          </div>
        </div>
      </div>
      <div className="border-t border-on-primary-container/20 py-lg">
        <div className="max-w-container-max mx-auto px-gutter flex flex-col md:flex-row justify-between items-center gap-md">
          <p className="text-on-primary-container font-body text-caption">
            © {new Date().getFullYear()} PropSpace | Developer & Maintainer: Lisinge Mokake Musonge
          </p>
        </div>
      </div>
    </footer>
  );
}
