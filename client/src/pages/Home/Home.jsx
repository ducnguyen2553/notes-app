import { MdAdd } from "react-icons/md";
import NoteCard from "../../components/Cards/NoteCard";
import AddEditNotes from "./AddEditNotes";
import { useEffect, useState } from "react";
import Modal from "react-modal";
import { useNavigate } from "react-router-dom";
// import axios from "axios";
import axiosInstance from "../../utils/axiosInstance";
import NavBar from "../../components/NavBar/NavBar";
import Toast from "../../components/ToastMessage/Toast";
import EmptyCard from "../../components/EmptyCard/EmptyCard";
import AddNotesImg from "../../assets/add-data.png";
import NoDataImg from "../../assets/no-data.jpg";

const Home = () => {
  const [openAddEditModal, setOpenAddEditModal] = useState({
    isShown: false,
    type: "add",
    data: null
  })

  const [showToastMsg, setShowToastMsg] = useState({
    isShown: false,
    message: "",
    type: "add"
  })

  const [allNotes, setAllNotes] = useState([]);
  const [userInfo, setUserInfo] = useState(null);

  const [isSearch, setIsSearch] = useState(false);

  const navigate = useNavigate();

  const showToastMessage = (message, type) => {
    setShowToastMsg({
      isShown: true,
      message,
      type
    })
  };

  const handleCloseToast = () => {
    setShowToastMsg({
      isShown: false,
      message: "",
      type: "add"
    })
  };

  //get user info
  const getUserInfo = async () => {
    try {
      const response = await axiosInstance.get("/auth/get-user");

      if (response.data && response.data.user) {
        setUserInfo(response.data.user);
      }
    } catch (error) {
      if (error.response.status === 401) {
        localStorage.clear();
        navigate("/login")
      }
    }
  };

  //get all notes
  const getAllNotes = async () => {
    try {
      const response = await axiosInstance.get("/notes");
      if (response.data && response.data.notes) {
        setAllNotes(response.data.notes);
        // console.log(response.data);
      }
    } catch (error) {
      console.log("An unexpected error occurred. Please try again.", error);
    }
  }

  //edit notes
  const handleEdit = (noteDetails) => {
    setOpenAddEditModal({ isShown: true, data: noteDetails, type: "edit" })
  }
  //delete note
  const deleteNote = async (data) => {

    try {
      const response = await axiosInstance.delete(`/notes/delete/${data._id}`);
      if (response.data && !response.data.error) {
        showToastMessage("Note Deleted Successfully!", "delete")
        getAllNotes();
      }
    } catch (error) {
      console.log("An unexpected error occurred. Please try again.", error);
    }
  }

  //update pin note
  const updatePinNote = async (noteData) => {
    try {
      const response = await axiosInstance.put(`/notes/update-note-pinned/${noteData._id}`, {
        isPinned: !noteData.isPinned,
      });
      if (response.data && response.data.note) {
        showToastMessage("Note Update Successfully!", "edit")
        // Cập nhật allNotes và đẩy note được pin lên đầu
        setAllNotes(prevNotes => {
          return prevNotes
            .map(note =>
              note._id === noteData._id
                ? { ...note, isPinned: response.data.note.isPinned }
                : note
            )
            .sort((a, b) => b.isPinned - a.isPinned); // notes pinned lên đầu
        });
      }
    } catch (error) {
      console.log(error);
      showToastMessage("An error occurred while updating pinned status.", "error");
    }
  }

  //search note
  const onSearchNote = async (query) => {

    try {
      const response = await axiosInstance.get("/notes/search-notes/", {
        params: { query }
      });

      if (response.data && response.data.notes) {
        setIsSearch(true);
        setAllNotes(response.data.notes);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleClearSearch = () => {
    setIsSearch(false);
    getAllNotes();
  }



  useEffect(() => {
    getAllNotes();
    getUserInfo();
    return () => { };
  }, []);

  return (
    <>
      <NavBar
        userInfo={userInfo}
        onSearchNote={onSearchNote}
        handleClearSearch={handleClearSearch}
      />
      <div className="container mx-auto 2xl:px-22">
        {allNotes.length > 0 ? (<div className="grid grid-cols-3 gap-4 mt-8">

          {allNotes.map((item) => (
            <NoteCard
              key={item._id}
              title={item.title}
              date={item.createdAt}
              content={item.content}
              tags={item.tags}
              isPinned={item.isPinned}
              onEdit={() => handleEdit(item)}
              onDelete={() => { deleteNote(item) }}
              onPinNote={() => { updatePinNote(item) }}
            />
          ))}

        </div>) : (<EmptyCard imgSrc={isSearch ? NoDataImg : AddNotesImg}
          message={isSearch ? "Oops! No notes found matching your search"
            : "Start creating your first Note! Click the 'Add' button to jot down your thought. Let's get started"} />)}
      </div>

      <button
        className="w-16 h-16 flex items-center justify-center cursor-pointer rounded-2xl bg-primary hover:bg-blue-600 absolute right-10 bottom-10"
        onClick={() => {
          setOpenAddEditModal({ isShown: true, type: "add", data: null })
        }}
      >
        <MdAdd className="text-[32px] text-white" />
      </button>

      <Modal
        ariaHideApp={false}// disable warning
        isOpen={openAddEditModal.isShown}
        onRequestClose={() => { }}
        style={{
          overlay: {
            backgroundColor: "rgba(0,0,0,0.2)",
          }
        }}
        contentLabel=""
        className="w-[40%] max-h-3/4 bg-white rounded-md mx-auto mt-14 p-5 overflow-auto"
      >
        <AddEditNotes
          type={openAddEditModal.type}
          noteData={openAddEditModal.data}

          onClose={() => {
            setOpenAddEditModal({
              isShown: false,
              type: "add",
              data: null
            })
          }}
          getAllNotes={getAllNotes}
          showToastMessage={showToastMessage}
        />
      </Modal>

      <Toast
        isShown={showToastMsg.isShown}
        message={showToastMsg.message}
        type={showToastMsg.type}
        onClose={handleCloseToast}
      />
    </>
  )
}

export default Home;