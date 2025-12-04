import { apiGetColors } from "../../API/ApiColor";
import { useEffect, useState } from "react";

export default function ColorSelector({ form, setForm }) {
  const [colors, setColors] = useState([]);

  useEffect(() => {
    apiGetColors().then((res) => setColors(res.data.result));
  }, []);

  const toggleColor = (colorId) => {
    const exists = form.colors.includes(colorId);
    if (exists)
      setForm({ ...form, colors: form.colors.filter((id) => id !== colorId) });
    else setForm({ ...form, colors: [...form.colors, colorId] });
  };

  return (
    <div className="mb-3">
      <label>Chọn màu</label>
      <div>
        {colors.map((c) => (
          <button
            type="button"
            key={c.id}
            onClick={() => toggleColor(c.id)}
            className={`btn me-2 ${
              form.colors.includes(c.id)
                ? "btn-primary"
                : "btn-outline-secondary"
            }`}
          >
            {c.name}
          </button>
        ))}
      </div>
    </div>
  );
}
