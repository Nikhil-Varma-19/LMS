import React, { useCallback, useState, useEffect } from "react";
import { useDropzone } from "react-dropzone";
import toast from "react-hot-toast";
import { FiUploadCloud } from "react-icons/fi";

export default function Upload({
  name,
  register,
  errors,
  setValue,
  video = false,
  label,
  editData = null,
  viewData = null,
}) {
  const [image, setImage] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);

  const previewImageFn = (file) => {
    const reader = new FileReader();
   reader.readAsDataURL(file);
    if (!video) {
       
      reader.onloadend = () => {
        const img = new Image();
        img.src = reader.result;

        img.onload = () => {
          const canvas = document.createElement("canvas");
          const WIDTH = 1027;
          const HEIGHT = 576;

          canvas.width = WIDTH;
          canvas.height = HEIGHT;

          const ctx = canvas.getContext("2d");

          ctx.drawImage(img, 0, 0, WIDTH, HEIGHT);

          const reSizeImg = canvas.toDataURL("image/jpeg", 0.9);
          setPreviewImage(reSizeImg);
          // setImage(file)
        };
      };
    }else{
      reader.onload=()=>{
        setPreviewImage(reader.result)
      }
    }
  };

  const onDrop = useCallback((acceptedFiles) => {
    console.log(acceptedFiles)
    const file = acceptedFiles ?? null;
    if (file?.length > 1) {
      toast.error(`Upload only one ${video ? "video" : "image"}`);
      return;
    }
    if (file) {
      previewImageFn(file[0]);
      setImage(file[0])
    }
  }, []);

  useEffect(() => {
    register(name, { required: true });
  }, [register]);

	useEffect(()=>{
     setValue(name,image)
	},[image,setValue])

  const { getInputProps, getRootProps, isDragActive } = useDropzone({
    accept: !video
      ? {
          "image/png": [".png"],
          "image/jpg": [".jpg"],
          "image/jpeg": [".jpeg"],
        }
      : { "video/*": [".mp4"] },
    onDrop,
  });

  return (
    <div {...getRootProps()} className="w-full ">
      <label className="text-white text-lg" htmlFor={name}>
        {label} <sup className="text-[#ec55557d] text-sm">*</sup>
      </label>
      <input name={name} id={name} {...getInputProps()} />
      <div className="text-white w-3/4 min-h-[280px] flex items-center justify-center outline mt-3">
        {previewImage ? (
          <div>
           {
            video ? (
              <video controls autoPlay>
                <source src={previewImage} type="video/mp4"/>
              </video>
            ) :( <img
              src={previewImage}
              alt="Uploaded Images"
              className="w-full h-full object-cover"
            />)
           }
          </div>
        ) : (
          <div className="flex flex-col items-center">
            <FiUploadCloud className="text-7xl text-yellow-5" />
            {isDragActive ? (
              <p>Drop the files here ...</p>
            ) : (
              <div>
                <p>
                  Drag and drop some files here, or{" "}
                  <span className="text-yellow-5">click</span> to select files
                </p>
                {
                  !video && <ul className="mt-5 flex list-disc justify-between space-x-12 text-center  text-richblack-200">
                  <li>{!video && "Aspect ratio 16:9"}</li>
                  <li>{!video && "Recommended size 1024x576"}</li>
                </ul>
                }
              </div>
            )}
          </div>
        )}
      </div>
			  {errors[name] && (
            <span className="text-[#e016167d]">
              {label} is required**
            </span>
          )}
    </div>
  );
}
