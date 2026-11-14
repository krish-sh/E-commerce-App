import { Link } from "react-router-dom";

const groups = [
  {
    title: "SHOP",
    links: [
      { label: "All products", to: "/products" },
      { label: "Shoes", to: "/products?category=Footwear" },
      { label: "Electronics", to: "/products?category=Electronics" },
      { label: "Clothing", to: "/products?category=Fashion" },
      { label: "Watches", to: "/products?category=Watches" },
    ],
  },
  {
    title: "ACCOUNT",
    links: [
      { label: "Login", to: "/login" },
      { label: "Register", to: "/register" },
      { label: "Cart", to: "/cart" },
      { label: "My orders", to: "/orders" },
    ],
  },
  {
    title: "HELP",
    links: [
      { label: "Contact", to: "/contact" },
      { label: "Shipping", to: "/shipping" },
      { label: "Returns", to: "/returns" },
      { label: "FAQ", to: "/faq" },
    ],
  },
];

const Footer = () => {
  return (
    <footer className="bg-[#17171A] text-[#D6D3CC]">
      <div className="mx-auto max-w-7xl px-4 pt-8 md:px-6 md:pt-12">
        <div className="grid grid-cols-2 gap-x-3 gap-y-4 md:grid-cols-[1.6fr_1fr_1fr_1fr] md:gap-8">
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="text-2xl font-bold text-white">
              One<span className="text-[#FB923C]">Pick</span>
            </Link>
            <p className="mt-2 max-w-xs leading-relaxed">
              One clear pick, every day. Shoes, tech, clothing and books.
            </p>
          </div>

          
          {groups.map((group) => (
            <div key={group.title}>
              <h3 className="mb-1 text-[13px] font-semibold tracking-widest text-[#A8A39A]">
                {group.title}
              </h3>
              <ul>
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="flex min-h-11 items-center hover:text-white md:min-h-9"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-col gap-1 border-t border-white/10 py-4 text-sm text-[#A8A39A] md:mt-10 md:flex-row md:justify-between md:py-5">
          <span>© {new Date().getFullYear()} OnePick. All rights reserved.</span>
          <span>Made in India</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;