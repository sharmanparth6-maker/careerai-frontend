function Button({ title, onClick, variant = "primary" }) {

  let styles = ""

  if (variant === "primary") {
    styles =
      "bg-blue-600 hover:bg-blue-700 text-white"
  }

  else if (variant === "outline") {
    styles =
      "border border-slate-700 hover:bg-slate-800 text-white"
  }

  else if (variant === "danger") {
    styles =
      "bg-red-600 hover:bg-red-700 text-white"
  }

  return (

    <button
      onClick={onClick}
      className={`px-7 py-3 rounded-xl text-lg font-semibold transition duration-300 ${styles}`}
    >
      {title}
    </button>

  )
}

export default Button