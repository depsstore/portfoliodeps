
import { Container } from "./styles";
import ScrollAnimation from "../ScrollAnimation/ScrollAnimation";

// IMPORT ASET SKILL
import htmlIcon from '../../assets/html-icon.svg';
import cssIcon from '../../assets/css-icon.svg';
import jsIcon from '../../assets/js-icon.svg';
import nodeIcon from '../../assets/node-icon.svg';
import mysqlIcon from '../../assets/mysql-icon.svg';
import boostrapIcon from '../../assets/bootstrap-icon.svg';
import tailwindIcon from '../../assets/tailwind.svg';
import laravelIcon from '../../assets/laravel.svg';
import phpIcon from '../../assets/php.svg';
import scriptIcon from '../../assets/a-script.svg';

export function About() {
  return (
    <Container id="about">

      {/* BAGIAN KIRI: ILUSTRASI */}
      <div className="about-image">
        <ScrollAnimation animateIn="fadeInLeft" delay={0.2 * 1000}>
          <img
            src="https://cdn-icons-png.flaticon.com/512/2103/2103633.png"
            alt="Ilustrasi kreativitas dan aktivitas digital Dep Frans"
            className="illustration-img"
          />
        </ScrollAnimation>
      </div>

      {/* BAGIAN KANAN: INFORMASI PROFIL */}
      <div className="about-text">

        {/* JUDUL */}
        <ScrollAnimation animateIn="fadeInRight">
          <h2>Tentang Saya</h2>
        </ScrollAnimation>

        {/* IDENTITAS DIRI */}
        <ScrollAnimation animateIn="fadeInRight" delay={0.1 * 1000}>
          <p>
            Halo! Perkenalkan, saya <b>Dep Frans Purnamalila Kosasih</b>,
            biasa dipanggil <b>Dep</b> dan dikenal di dunia digital
            dengan username <b>whycmgindo</b>. Saya merupakan seorang
            pelajar berusia 17 tahun yang berasal dari
            <b> Bantarujeg, Kabupaten Majalengka, Jawa Barat, Indonesia</b>.
          </p>
        </ScrollAnimation>

        {/* KEPRIBADIAN */}
        <ScrollAnimation
          animateIn="fadeInRight"
          delay={0.2 * 1000}
          style={{ marginTop: "1.5rem" }}
        >
          <p>
            Saya adalah pribadi yang memiliki rasa ingin tahu,
            senang mengeksplorasi hal baru, dan selalu tertarik
            untuk mengembangkan kemampuan diri. Saya percaya bahwa
            setiap pengalaman, proses belajar, dan perjalanan hidup
            memiliki nilai tersendiri dalam membentuk karakter
            serta cara pandang seseorang terhadap masa depan.
          </p>
        </ScrollAnimation>

        {/* PENDIDIKAN */}
        <ScrollAnimation
          animateIn="fadeInRight"
          delay={0.3 * 1000}
          style={{ marginTop: "1.5rem" }}
        >
          <p>
            Saat ini saya sedang menempuh pendidikan di SMK
            dengan jurusan <b>Pengembangan Perangkat Lunak dan Gim
            (PPLG)</b>. Lingkungan pendidikan tersebut menjadi salah
            satu tempat bagi saya untuk belajar, mencoba berbagai
            hal, mengenali potensi diri, dan memperluas wawasan
            mengenai perkembangan dunia modern.
          </p>
        </ScrollAnimation>

        {/* MINAT DAN HOBI */}
        <ScrollAnimation
          animateIn="fadeInRight"
          delay={0.4 * 1000}
          style={{ marginTop: "1.5rem" }}
        >
          <p>
            Di luar aktivitas pendidikan, saya juga memiliki
            ketertarikan pada dunia kreatif dan hiburan digital.
            Saya senang membuat <b>fanart</b>, menikmati berbagai
            permainan <b>gaming</b>, serta mengeksplorasi ide untuk
            membuat <b>konten video yang menyenangkan dan menghibur</b>.
            Bagi saya, aktivitas tersebut merupakan cara untuk
            mengekspresikan kreativitas dan menikmati proses berkarya.
          </p>
        </ScrollAnimation>

        {/* KREATIVITAS DAN PANDANGAN */}
        <ScrollAnimation
          animateIn="fadeInRight"
          delay={0.5 * 1000}
          style={{ marginTop: "1.5rem" }}
        >
          <p>
            Saya percaya bahwa kreativitas tidak terbatas pada
            satu bidang saja. Seni, permainan, video, dan teknologi
            merupakan media berbeda yang dapat digunakan untuk
            menuangkan ide, menyampaikan sesuatu, serta menciptakan
            pengalaman yang berkesan. Saya ingin terus mencoba,
            belajar, dan menemukan hal-hal baru yang dapat
            memberikan nilai positif.
          </p>
        </ScrollAnimation>

        {/* KETERTARIKAN TEKNOLOGI */}
        <ScrollAnimation
          animateIn="fadeInRight"
          delay={0.6 * 1000}
          style={{ marginTop: "1.5rem" }}
        >
          <p>
            Selain memiliki minat di bidang kreatif, saya juga
            tertarik pada <b>teknologi dan pengembangan perangkat
            lunak</b>. Ketertarikan ini membawa saya mengenal
            Software Engineering dan Web Development, mulai dari
            membangun tampilan website hingga mempelajari cara
            kerja sistem dan pengolahan data.
          </p>
        </ScrollAnimation>

        {/* KEAHLIAN */}
        <ScrollAnimation
          animateIn="fadeInRight"
          delay={0.7 * 1000}
          style={{ marginTop: "2rem" }}
        >
          <h3>Teknologi yang Saya Pelajari</h3>
          <p>
            Beberapa bahasa pemrograman, framework, dan teknologi
            yang pernah saya pelajari dan gunakan dalam proses
            pengembangan proyek.
          </p>
        </ScrollAnimation>

        {/* DAFTAR ICON SKILL */}
        <div className="hard-skills">

          <div className="hability">
            <ScrollAnimation animateIn="fadeInUp" delay={0.12 * 1000}>
              <img src={jsIcon} alt="JavaScript" />
            </ScrollAnimation>
          </div>

          <div className="hability">
            <ScrollAnimation animateIn="fadeInUp" delay={0.14 * 1000}>
              <img src={nodeIcon} alt="Node.js" />
            </ScrollAnimation>
          </div>

          <div className="hability">
            <ScrollAnimation animateIn="fadeInUp" delay={0.16 * 1000}>
              <img src={mysqlIcon} alt="MySQL" />
            </ScrollAnimation>
          </div>

          <div className="hability">
            <ScrollAnimation animateIn="fadeInUp" delay={0.17 * 1000}>
              <img src={htmlIcon} alt="HTML" />
            </ScrollAnimation>
          </div>

          <div className="hability">
            <ScrollAnimation animateIn="fadeInUp" delay={0.18 * 1000}>
              <img src={cssIcon} alt="CSS" />
            </ScrollAnimation>
          </div>

          <div className="hability">
            <ScrollAnimation animateIn="fadeInUp" delay={0.19 * 1000}>
              <img src={boostrapIcon} alt="Bootstrap" />
            </ScrollAnimation>
          </div>

          <div className="hability">
            <ScrollAnimation animateIn="fadeInUp" delay={0.22 * 1000}>
              <img src={tailwindIcon} alt="Tailwind CSS" />
            </ScrollAnimation>
          </div>

          <div className="hability">
            <ScrollAnimation animateIn="fadeInUp" delay={0.23 * 1000}>
              <img src={laravelIcon} alt="Laravel" />
            </ScrollAnimation>
          </div>

          <div className="hability">
            <ScrollAnimation animateIn="fadeInUp" delay={0.24 * 1000}>
              <img src={phpIcon} alt="PHP" />
            </ScrollAnimation>
          </div>

          <div className="hability">
            <ScrollAnimation animateIn="fadeInUp" delay={0.25 * 1000}>
              <img src={scriptIcon} alt="Google Apps Script" />
            </ScrollAnimation>
          </div>

        </div>
      </div>
    </Container>
  );
}
