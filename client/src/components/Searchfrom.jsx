import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

const SearchForm = ({
  className = "",
  inputClassName = "",
  basePath = "/products",
}) => {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [text, setText] = useState(params.get("search") || "");

  useEffect(() => {
    setText(params.get("search") || "");
  }, [params]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const query = text.trim();
    const next = new URLSearchParams();

    if (query) next.set("search", query);

    const category = params.get("category");
    if (category) next.set("category", category);

    const qs = next.toString();
    navigate(qs ? `${basePath}?${qs}` : basePath);
  };

  return (
    <form role="search" onSubmit={handleSubmit} className={className}>
      <input
        type="search"
        className={inputClassName}
        aria-label="Search products"
        placeholder="Search products"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
    </form>
  );
};

export default SearchForm;
