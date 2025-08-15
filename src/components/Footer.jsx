import footerData from "../data/footer";

export default function Footer() {
  return (
    <footer className="bg-black text-center text-sm text-gray-300 py-10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 text-left sm:text-center">
          {footerData.map((section, idx) => (
            <div key={idx}>
              <h4 className="text-lg font-bold mb-3">{section.title}</h4>
              <ul className="space-y-1">
                {section.links.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="hover:text-[#006ac2] transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <div className="mt-10 text-xs text-gray-500 px-4">
          <p>
            Usage of 98acres.com to upload content showing area in non standard
            units or which enables targeting by religion/community/caste/race is
            prohibited. Please report inappropriate content by writing to us at
            report abuse.
          </p>
          <p className="mt-3">
            All trademarks are the property of their respective owners. All
            rights reserved - Info Edge (India) Ltd.
            <br />A naukri.com group venture.
          </p>
        </div>
      </div>
    </footer>
  );
}
