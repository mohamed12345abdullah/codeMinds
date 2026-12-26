

'use client'
import React, { useEffect, useState } from "react";
import "./courses.css"
import { getCourses ,deleteCourse } from "../../apis/course";
// import "./courses.module.css";
import NavbarPage from "../../components/Navbar";
import {back_end_base_url} from "@/config/config"

const baseUrl = `${back_end_base_url}api`;
// لو عندك baseUrl ثابت
// const baseUrl = "http://localhost:4000/api";

// كل مسارات الكتابة على الكورسات محمية بـ router.use(auth) في الباك إند،
// فلازم نبعت التوكن مع الطلب. من غيره الباك إند بيرجع 401 وما بيتحفظش حاجة.
const authHeaders = (): Record<string, string> => {
  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
  return token ? { Authorization: `Bearer ${token}` } : {};
};

// رسالة الخطأ الحقيقية من الباك إند بدل رسالة عامة.
const errorFrom = async (response: Response, fallback: string) => {
  const body = await response.json().catch(() => null);
  return new Error(body?.message || fallback);
};

interface FormDataType {
  _id: string;
  title: string;
  description: string;
  price: string;
  image: File | null;
}

interface courseType{
  _id:string;
  title:string;
  description:string;
  price:string;
  imageUrl:string;
}

const CourseForm = () => {
  const [formData, setFormData] = useState<FormDataType>({
    _id: "",
    title: "",
    description: "",
    price: "",
    image: null,
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value, files } = e.target as HTMLInputElement;

    if (name === "image" && files && files.length > 0) {
      setFormData((prev) => ({
        ...prev,
        image: files[0],
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const [saveError, setSaveError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaveError("");
    try {
      if (formData._id) {
        await updateCourse(formData);
      } else {
        await createCourse(formData);
      }
    } catch (error) {
      // لو الحفظ فشل نفضل فاتحين الفورم ونوري الخطأ، بدل ما نقفله كأنه نجح.
      setSaveError(error instanceof Error ? error.message : "فشل الحفظ");
      return;
    }
    closeModal();
    setFormData({
      _id: "",
      title: "",
      description: "",
      price: "",
      image: null,
    });
  };

  const [isModalOpen, setIsModalOpen] = useState(false);
  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);
  const [courses,setCourses]=useState([] as courseType[])     
  const fetchCourses = async () => {
    try {
      const res = await getCourses();
      setCourses(res.data);
    } catch (error) {
      console.error("Error fetching courses:", error);
    }
  };
  useEffect(() => {
    fetchCourses();
  }, []);

  const handleDeleteCourse = async (id: string) => {
    try {
      await deleteCourse(id);
      fetchCourses();
    } catch (error) {
      console.error("Error deleting course:", error);
    }
  };
  
  // Create course with FormData
const createCourse = async (params: FormDataType) => {
  try {
    const formData = new FormData();
    formData.append("title", params.title);
    formData.append("description", params.description);
    formData.append("price", params.price);
    if (params.image) formData.append("image", params.image);
    console.log(formData);
    const response = await fetch(`${baseUrl}/courses`, {
      method: "POST",
      headers: authHeaders(),
      body: formData,
    });

    if (!response.ok) throw await errorFrom(response, "فشل إنشاء الكورس");

    const data = await response.json();
    console.log("Course created:", data);
    fetchCourses();
    return data;
  } catch (error) {
    console.error("Error creating course:", error);
    throw error;
  }
};


// Update course with FormData
const updateCourse = async (params: FormDataType) => {
  try {
    const formData = new FormData();
    formData.append("title", params.title);
    formData.append("description", params.description);
    formData.append("price", params.price);
    if (params.image) formData.append("image", params.image);
    console.log(formData);
    const response = await fetch(`${baseUrl}/courses/${params._id}`, {
      method: "PUT",
      headers: authHeaders(),
      body: formData,
    });

    if (!response.ok) throw await errorFrom(response, "فشل تحديث الكورس");

    const data = await response.json();
    console.log("Course updated:", data);
    fetchCourses();
    return data;
  } catch (error) {
    console.error("Error updating course:", error);
    throw error;
  }
};

const handleUpdateCourse = async (course: courseType) => {
  try {
    setFormData({
      _id: course._id,
      title: course.title,
      description: course.description,
      price: course.price,
      image: null,
    });
    openModal();
  } catch (error) {
    console.error("Error updating course:", error);
  }
};

  return (
    <div className="course-manager-container"> 
    <NavbarPage />
    <button onClick={openModal}>Add Course</button>
    {
      <div className="courses">
        {
          courses?.map((course) => (
            <div key={course._id} className="course-card">
              <img src={course.imageUrl} alt={course.title} className="course-image" />
              <h3>{course.title}</h3>
              <p>{course.description}</p>
              <p>{course.price}</p>
              <button className="update-button" onClick={() => handleUpdateCourse(course)} >Update</button>
              <button className="delete-button" onClick={() => handleDeleteCourse(course._id)} >Delete</button>
            </div>
          ))
        }
      </div>
    }
    {
      isModalOpen && (
    <form onSubmit={handleSubmit} className="course-form">
      <div onClick={closeModal} className="close-button"> X </div> 
      <input
        type="text"
        name="title"
        placeholder="Title"
        value={formData.title}
        onChange={handleChange}
        required
        className="course-input"
      />

      <textarea
        name="description"
        placeholder="Description"
        value={formData.description}
        onChange={handleChange}
        required
        className="course-input"
      />

      <input
        type="number"
        name="price"
        placeholder="Price"
        value={formData.price}
        onChange={handleChange}
        required
        className="course-input"
      />

      <input
        type="file"
        name="image"
        accept="image/*"
        onChange={handleChange}
        className="course-input"
      />

      {saveError && (
        <p style={{ color: "#b00020", margin: "8px 0" }}>{saveError}</p>
      )}

      <button
        type="submit"
        className="course-button"
      >
        {formData._id ? "Update Course" : "Create Course"}
      </button>
    </form>
    )
    }
    </div>
  );
};






export default CourseForm;
