import IconBtn from './IconBtn'

export default function ConfirmModal({ modalData }) {
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black bg-opacity-50">
      <div className="rounded-md bg-richblack-800 p-6 text-white shadow-lg w-[90%] max-w-md">
        <p className="text-lg font-semibold mb-2">{modalData.text1}</p>
        <p className="mb-4">{modalData.text2}</p>
        <div className="flex justify-end gap-4">
          <IconBtn
            text={modalData.btn1Text}
            onClick={modalData.btn1Handler}
          />
          <button
            onClick={modalData.btn2Handler}
            className="px-4 py-2 bg-gray-600 rounded hover:bg-gray-500"
          >
            {modalData.btn2Text}
          </button>
        </div>
      </div>
    </div>
  );
}
