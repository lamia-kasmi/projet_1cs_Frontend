import { useRef, useState } from "react";
import PencilIcon from "./PencilIcon";
import Modal from "./Modal";

const Profile = ({ onAvatarUpdate }) => {
  const avatarUrl = useRef(
    "https://www.chrhealth.org/wp-content/uploads/2017/08/user-image-1.jpg"
  );
  const [modalOpen, setModalOpen] = useState(false);

  // const updateAvatar = (imgSrc) => {
  //   avatarUrl.current = imgSrc;
  //   console.log( avatarUrl.current)
  // };
  const updateAvatar = (imgSrc) => {
    avatarUrl.current = imgSrc;
    onAvatarUpdate(imgSrc); // Trigger the callback function with the updated image source
  };
 

  return (
    <div className="flex flex-col items-center pt-12">
      <div className="relative">
        <img
          src={avatarUrl.current}
          alt="Avatar"
          className="w-[150px] h-[150px] rounded-full border-2 border-purple-900"
        />
        <button
          className="absolute -bottom-3 left-0 right-0 m-auto w-fit p-[.35rem] rounded-full bg-purple-900 hover:bg-white border border-purple-900"
          title="Change photo"
          onClick={() => setModalOpen(true)}
        >
          <PencilIcon />
        </button>
      </div>
      {/* <h2 className="text-white font-bold mt-6">Mack Aroney</h2>
      <p className="text-gray-500 text-xs mt-2">Software Engineer</p> */}
      {modalOpen && (
        <Modal
          updateAvatar={updateAvatar}
          closeModal={() => setModalOpen(false)}
        
     
        />
      )}
    </div>
  );
};

export default Profile;
