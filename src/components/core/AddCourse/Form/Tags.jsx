import { useEffect, useState } from "react";
import { RxCross2 } from "react-icons/rx";
import { useSelector } from "react-redux";

export default function Tags({
  label,
  name,
  placeholder,
  errors,
  register,
  getValues,
  setValue,
  tagC,
	required
}) {
  const [tag, setTag] = useState("");
  const [tagArray, setTagArray] = useState([]);
  const { editCourse, course } = useSelector((state) => state.course);

  const addTags = () => {
    const trimmedTag = tag.trim();
    if (trimmedTag === "" || tagArray.includes(trimmedTag)) return;
    setTagArray((prev) => [...prev, trimmedTag]);
    setTag("");
  };

  const handleEnter = (e) => {
    if (e.key == "Enter") {
      e.preventDefault();
      addTags();
    }
  };

  const removeTag = (index) => {
    //  const tempArray=[...tagArray]
    //  tempArray.splice(index,1)
    const tempArray = tagArray.filter((_, i) => i !== index);
    setTagArray(tempArray);
  };

  const removeAllTag = () => {
    setTagArray([]);
  };
  const handleTags = (e) => {
    e.preventDefault();
    addTags();
  };

	useEffect(()=>{
    if(editCourse){
      const result=tagC ? course?.tag : course?.instructions
      setTagArray(result)
    }
  register(name,{required:true,validate : (value) => value.length > 0})
	},[])


  useEffect(() => {
    setValue(name, tagArray);
  }, [tagArray]);

  return (
    <div className="flex flex-col space-y-4">
      <label htmlFor={name} className="text-richblue-5">{label} {required  && <sup className="text-[#ec55557d] text-sm">*</sup>}</label>
			{errors[name] && <span className="text-[#e016167d]">{label} is required**</span>}
      {tagC && (
        <div className="flex flex-wrap gap-4 my-2">
          {tagArray.length > 0 && (
            <button
              onClick={removeAllTag}
              className="text-black bg-white rounded px-2 text-sm font-semibold "
            >
              Clear All
            </button>
          )}
          {tagArray.length > 0 &&
            tagArray.map((item, index) => (
              <span
                key={index}
                className="flex flex-row items-center gap-x-1 bg-yellow-100 text-black rounded-md px-2"
              >
                {item}{" "}
                <RxCross2
                  className="cursor-pointer"
                  onClick={() => removeTag(index)}
                />
              </span>
            ))}
        </div>
      )}
      <input
        type="text"
        placeholder={placeholder}
        value={tag}
        onChange={(e) => setTag(e.target.value)}
        onKeyDown={handleEnter}
        className="pl-3 rounded-md"
      />
      {!tagC && (
        <div className="flex flex-col my-3 gap-y-1">
					{
						tagArray.length > 0 && (
							 <button
              onClick={removeAllTag}
              className="text-black bg-white rounded px-2 text-sm font-semibold w-20"
            >
              Clear All
            </button>
						)
					}
          {tagArray.length > 0 &&
            tagArray.map((item, index) => (
              <div key={index} className="flex flex-row flex-wrap justify-between items-center max-w-full">
                <h2 className="text-richblack-25 text-base flex flex-1 w-full  overflow-hidden">{item}</h2>
                <RxCross2
                  className="cursor-pointer text-[20px] "
                  onClick={() => removeTag(index)}
                />
              </div>
            ))}
        </div>
      )}
      {/* Ingnore <button onClick={handleTags} className='hidden'>Add Tags</button> */}
      
    </div>
  );
}
