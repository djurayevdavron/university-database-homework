import { useState } from "react";
import "../styles/homework.css";
function Homework() {
  const [showTask, setShowTask] = useState(false);
  const [showImages, setShowImages] = useState(false);

  const [selectedImage, setSelectedImage] = useState(null);
  const images = [
    "1-qadam - Create Teachers Table.png",
    "1-qadam - Insert Teachers Data.png",
    "1-qadam - View Teachers Table.png",

    "2-qadam - Create Students Table.png",
    "2-qadam - Insert Students Data.png",

    "3-qadam - JOIN Teachers and Students.png",

    "4-qadam - WHERE Age Greater Than 20.png",
    "4-qadam - WHERE Grade Greater Than 85.png",
    "4-qadam - WHERE Age Greater Than 20 AND Grade Greater Than 85.png",
    "4-qadam - WHERE Grade Greater Than 90 OR Age Less Than 18.png",

    "5-qadam - LIKE Names Starting With A.png",
    "5-qadam - LIKE Names Containing bek.png",
    "5-qadam - LIKE Names Ending With ov.png",

    "6-qadam - BETWEEN Grade 70 And 90.png",
    "6-qadam - IN Operator Names.png",

    "7-qadam - IS NULL Scholarship.png",

    "8-qadam - ORDER BY Grade ASC.png",
    "8-qadam - ORDER BY Grade DESC.png",
    "8-qadam - Top 5 Students LIMIT.png",

    "9-qadam - AVG Grade.png",
    "9-qadam - COUNT Total Students.png",
    "9-qadam - MAX Grade.png",
    "9-qadam - MIN Grade.png",
    "9-qadam - SUM Scholarship.png",

    "10-qadam - GROUP BY Student Count.png",
    "10-qadam - HAVING At Least 3 Students.png",

    "Bonus - Teacher With Highest Average Grade.png",
  ];

  return (
    <div className="container">
      <h1 className="title">
        PostgreSQL University Database
        <br />
        Homework
      </h1>
      <div className="buttons">
        <button onClick={() => setShowTask(!showTask)} className="btn">
          Vazifa shartlari
        </button>

        <button onClick={() => setShowImages(!showImages)} className="btn">
          Screenshots
        </button>
      </div>
      {showTask && (
        <div className="task-box">
          <h2>Universitet Ma'lumotlar Bazasi</h2>

          {showTask && (
            <div className="task-box">
              <h2>PostgreSQL Amaliy Vazifa - Universitet Ma'lumotlar Bazasi</h2>

              <p>
                Ushbu vazifada siz universitet ma'lumotlar bazasini
                yaratishingiz kerak. Barcha topshiriqlarni PostgreSQL yordamida
                bajarish talab qilinadi.
              </p>

              <p>
                <b>Mavzular:</b> PRIMARY KEY, FOREIGN KEY, JOIN, WHERE, AND, OR,
                LIKE, BETWEEN, IN, IS NULL, ORDER BY, LIMIT, COUNT, SUM, AVG,
                MAX, MIN, GROUP BY, HAVING.
              </p>

              <div className="step">
                <h3>1-qadam. teachers jadvali</h3>

                <p>
                  Universitetdagi o'qituvchilar haqida ma'lumot saqlash uchun
                  <b> teachers </b> nomli jadval yarating.
                </p>

                <p>
                  Ustunlar:
                  <br />
                  id - SERIAL PRIMARY KEY
                  <br />
                  name - VARCHAR(50)
                  <br />
                  subject - VARCHAR(50)
                  <br />
                  experience_years - INT
                </p>

                <p>Kamida 5 ta o'qituvchi qo'shing.</p>
              </div>

              <div className="step">
                <h3>2-qadam. students jadvali</h3>

                <p>students nomli jadval yarating.</p>

                <p>
                  id - SERIAL PRIMARY KEY
                  <br />
                  name - VARCHAR(50)
                  <br />
                  age - INT
                  <br />
                  grade - INT
                  <br />
                  scholarship - INT
                  <br />
                  teacher_id - INT REFERENCES teachers(id)
                </p>

                <p>
                  Kamida 15 ta talaba qo'shing. Ba'zi scholarship qiymatlari
                  NULL bo'lsin.
                </p>
              </div>

              <div className="step">
                <h3>3-qadam. JOIN</h3>

                <p>
                  JOIN yordamida barcha o'qituvchilar va ularga tegishli
                  talabalarni chiqaring.
                </p>
              </div>

              <div className="step">
                <h3>4-qadam. WHERE, AND, OR</h3>

                <ul>
                  <li>Yoshi 20 dan katta talabalar.</li>

                  <li>Bahosi 85 dan katta talabalar.</li>

                  <li>Yoshi 20 dan katta va bahosi 85 dan katta talabalar.</li>

                  <li>
                    Bahosi 90 dan katta yoki yoshi 18 dan kichik talabalar.
                  </li>
                </ul>
              </div>

              <div className="step">
                <h3>5-qadam. LIKE</h3>

                <ul>
                  <li>Ismi A harfi bilan boshlanuvchilar.</li>

                  <li>Ismida 'bek' qatnashganlar.</li>

                  <li>Ismi 'ov' bilan tugaganlar.</li>
                </ul>
              </div>

              <div className="step">
                <h3>6-qadam. BETWEEN va IN</h3>

                <ul>
                  <li>Bahosi 70 va 90 oralig'idagi talabalar.</li>

                  <li>Ismi Ali, Hasan yoki Aziz bo'lgan talabalar.</li>
                </ul>
              </div>

              <div className="step">
                <h3>7-qadam. IS NULL</h3>

                <p>Scholarship qiymati mavjud bo'lmagan talabalarni toping.</p>
              </div>

              <div className="step">
                <h3>8-qadam. ORDER BY va LIMIT</h3>

                <ul>
                  <li>Bahosi bo'yicha o'sish tartibida saralang.</li>

                  <li>Bahosi bo'yicha kamayish tartibida saralang.</li>

                  <li>Eng yaxshi 5 nafar talabani chiqaring.</li>
                </ul>
              </div>

              <div className="step">
                <h3>9-qadam. Statistik ma'lumotlar</h3>

                <p>
                  COUNT(), SUM(), AVG(), MAX(), MIN() yordamida talabalar haqida
                  statistika chiqaring.
                </p>
              </div>

              <div className="step">
                <h3>10-qadam. GROUP BY va HAVING</h3>

                <ul>
                  <li>
                    Har bir o'qituvchiga nechta talaba biriktirilganini
                    hisoblang.
                  </li>

                  <li>
                    Kamida 3 ta talabaga ega bo'lgan o'qituvchilarni chiqaring.
                  </li>
                </ul>
              </div>

              <div className="step">
                <h3>Bonus</h3>

                <p>
                  Talabalari o'rtacha eng yuqori bahoga ega bo'lgan o'qituvchini
                  toping.
                </p>
              </div>
            </div>
          )}
        </div>
      )}
      {showImages && (
        <div className="gallery">
          {images.map((img, index) => (
            <div className="card" key={index}>
              <img
                src={`/screenshots/${img}`}
                alt={img}
                onClick={() => setSelectedImage(`/screenshots/${img}`)}
              />

              <h3>{img.replace(".png", "")}</h3>
            </div>
          ))}
        </div>
      )}
      {selectedImage && (
        <div className="modal" onClick={() => setSelectedImage(null)}>
          <img src={selectedImage} className="modal-img" />
        </div>
      )}
    </div>
  );
}
export default Homework;
