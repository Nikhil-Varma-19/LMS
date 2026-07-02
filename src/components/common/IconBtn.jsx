
export default function IconBtn({
	text,
	children,
	onClick,
	outline=false,
	disabled,
	customClasses,
	type,
}) {
	return (
		 <button
        disabled={disabled}
        onClick={onClick}
        className={`flex items-center  ${
          outline ? "border border-yellow-50 bg-transparent" : "bg-yellow-50"
        } cursor-pointer gap-x-2 rounded-md py-1 px-4 font-semibold text-richblack-900 ${customClasses}`}
        type={type}
      >
        {children ? (
          <div className="flex flex-row items-center gap-x-2">
            <span className={`${outline && "text-yellow-50"}`}>{text}</span>
            {children}
          </div>
        ) : (
          text
        )}
      </button>
	)
}
