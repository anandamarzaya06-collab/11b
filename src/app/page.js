"use client";

import { useState } from "react";
import DataJson from "../utils/11b.json";
import Datasd from "../utils/t.json";

export default function Home() {
  const [search, setSearch] = useState("");
  const [teacherSearch, setTeacherSearch] = useState("");

  const filteredStudents = DataJson.filter((student) =>
    `${student.firstname} ${student.lastname} ${student.job}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const filteredTeachers = Datasd.filter((teacher) =>
    `${teacher.firstname} ${teacher.lastname} ${teacher.job}`
      .toLowerCase()
      .includes(teacherSearch.toLowerCase())
  );

  return (
    <div className="bg-gray-100 p-8">
      {/* ── STUDENT LIST ── */}
      <h1 className="text-4xl font-bold mb-8 text-center text-gray-900">
        Student List
      </h1>

      <input
        type="text"
        placeholder="Search student..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="p-2 border rounded mb-6 w-full max-w-md block mx-auto"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
        {filteredStudents.length === 0 ? (
          <p className="text-red-500 text-center col-span-full">
            Хэрэглэгч байхгүй байна
          </p>
        ) : (
          filteredStudents.map((student) => (
            <div key={student.id} className="bg-white rounded-lg shadow-lg p-6">
              {student.image && (
                <img
                  src={student.image}
                  alt={student.firstname}
                  className="w-20 h-20 rounded-full object-cover mx-auto mb-3"
                />
              )}

              {student.countryImage && (
                <div className="flex items-center gap-2 mb-2">
                  <img
                    src={student.countryImage}
                    alt={student.country}
                    className="w-8 h-5 object-cover rounded"
                  />
                  <span className="text-sm text-gray-900">{student.country}</span>
                </div>
              )}

              <h2 className="text-xl font-semibold text-gray-900">
                {student.firstname} {student.lastname}
              </h2>
              <p className="text-gray-900">{student.email}</p>
              <p className="text-gray-900">
                <strong>Age:</strong> {student.Age}
              </p>
              <p className="text-gray-900">
                <strong>Job:</strong> {student.job}
              </p>

              <div className="mt-2">
                <strong className="text-gray-900">Items:</strong>
                <div className="flex gap-2 mt-1 flex-wrap">
                  {student.items?.map((item) => (
                    <div key={item.id} className="flex flex-col items-center">
                      {item.image && (
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-10 h-10 object-cover rounded"
                        />
                      )}
                      <span className="text-xs text-gray-900 mt-1">{item.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button className="bg-red-500 text-white py-2 px-4 rounded mt-3 w-full">
                Delete
              </button>
            </div>
          ))
        )}
      </div>

      {/* ── TEACHER LIST ── */}
      <h1 className="text-4xl font-bold mt-12 mb-8 text-center text-gray-900">
        Teacher List
      </h1>

      <input
        type="text"
        placeholder="Search teacher..."
        value={teacherSearch}
        onChange={(e) => setTeacherSearch(e.target.value)}
        className="p-2 border rounded mb-6 w-full max-w-md block mx-auto"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
        {filteredTeachers.length === 0 ? (
          <p className="text-red-500 text-center col-span-full">
            Хэрэглэгч байхгүй байна
          </p>
        ) : (
          filteredTeachers.map((teacher) => (
            <div key={teacher.id} className="bg-white rounded-lg shadow-lg p-6">
              {teacher.image && (
                <img
                  src={teacher.image}
                  alt={teacher.firstname}
                  className="w-20 h-20 rounded-full object-cover mx-auto mb-3"
                />
              )}

              {teacher.countryImage && (
                <div className="flex items-center gap-2 mb-2">
                  <img
                    src={teacher.countryImage}
                    alt={teacher.country}
                    className="w-8 h-5 object-cover rounded"
                  />
                  <span className="text-sm text-gray-900">{teacher.country}</span>
                </div>
              )}

              <h2 className="text-xl font-semibold text-gray-900">
                {teacher.firstname} {teacher.lastname}
              </h2>
              <p className="text-gray-900">{teacher.email}</p>
              <p className="text-gray-900">
                <strong>Age:</strong> {teacher.Age}
              </p>
              <p className="text-gray-900">
                <strong>Job:</strong> {teacher.job}
              </p>

              <div className="mt-2">
                <strong className="text-gray-900">Items:</strong>
                <div className="flex gap-2 mt-1 flex-wrap">
                  {teacher.items?.map((item) => (
                    <div key={item.id} className="flex flex-col items-center">
                      {item.image && (
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-10 h-10 object-cover rounded"
                        />
                      )}
                      <span className="text-xs text-gray-900 mt-1">{item.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button className="bg-red-500 text-white py-2 px-4 rounded mt-3 w-full">
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}