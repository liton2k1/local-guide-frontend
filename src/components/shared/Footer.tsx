import { Command } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/50 py-12 transition-colors duration-300">
      <div className="container mx-auto px-4">
        {/* Top Section */}
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Command className="w-10 h-10 text-primary" />
              <span className="text-xl font-bold text-gray-900 dark:text-white">
                Local Guide
              </span>
            </div>
            <p className="text-gray-600 dark:text-gray-500 text-sm">
              A trusted Local Guide for tourists in Bangladesh.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">For Tourists</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#" className="hover:text-foreground transition">
                  Find Tours
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition">
                  How it Works
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition">
                  Safety
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">For Guides</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#" className="hover:text-foreground transition">
                  Become a Guide
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition">
                  Guide Resources
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition">
                  Success Stories
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#" className="hover:text-foreground transition">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition">
                  Contact
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-200 dark:border-gray-800 pt-8 text-center text-sm text-gray-600 dark:text-gray-500">
          <p>© 2025 Local Guide. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
