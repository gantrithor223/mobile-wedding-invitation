import { useState } from 'react'
import { content, images, galleryImages } from './content'
import { Giscus } from './Giscus'
import { Lightbox } from './Lightbox'
import './App.css'

function Section({ children, className = '' }) {
  return <section className={`section ${className}`}>{children}</section>
}

function Hero({ onImageClick }) {
  return (
    <Section className="hero">
      <div className="hero-inner">
        <p className="hero-text">{content.mainHeading}</p>
        <h1 className="hero-names">{content.coupleNames}</h1>
        <p className="hero-datetime">
          {content.date} {content.time}
        </p>
        <p className="hero-venue">{content.venueName}</p>
      </div>
      <button
        type="button"
        className="hero-image-wrap image-clickable"
        onClick={() => onImageClick?.(0)}
        aria-label="사진 크게 보기"
      >
        <img src={images.hero} alt="이승준, 한지완" className="hero-image" loading="eager" />
      </button>
    </Section>
  )
}

function Intro({ onImageClick }) {
  const g = content.groomParents
  const b = content.brideParents
  return (
    <Section className="intro">
      <div className="intro-block">
        <h2 className="section-title">인사말</h2>
        <p className="intro-couple">{content.coupleNames}</p>
        <p className="intro-text">{content.mainHeading}</p>
      </div>
      <div className="parents-block">
        <p className="parents-line">
          <span className="parents-label">{g.label}</span> 부 {g.father} · 모 {g.mother}
        </p>
        <p className="parents-line">
          <span className="parents-label">{b.label}</span> 부 {b.father} · 모 {b.mother}
        </p>
      </div>
      <div className="intro-gallery">
        <button
          type="button"
          className="intro-image-wrap image-clickable"
          onClick={() => onImageClick?.(1)}
          aria-label="사진 크게 보기"
        >
          <img src={images.image1} alt="이승준, 한지완" className="intro-image" loading="lazy" />
        </button>
        <button
          type="button"
          className="intro-image-wrap image-clickable"
          onClick={() => onImageClick?.(2)}
          aria-label="사진 크게 보기"
        >
          <img src={images.image2} alt="" className="intro-image" loading="lazy" />
        </button>
      </div>
    </Section>
  )
}

function WeddingInfo() {
  const copy = (text) => {
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(text)
  }
  return (
    <Section className="wedding">
      <h2 className="section-title">예식 안내</h2>
      <div className="wedding-cards">
        <div className="wedding-card" onClick={() => copy(content.date)} role="button" tabIndex={0}>
          <span className="wedding-label">날짜</span>
          <span className="wedding-value">{content.date}</span>
        </div>
        <div className="wedding-card" onClick={() => copy(content.time)} role="button" tabIndex={0}>
          <span className="wedding-label">시간</span>
          <span className="wedding-value">{content.time}</span>
        </div>
        <div className="wedding-card" onClick={() => copy(content.venueName)} role="button" tabIndex={0}>
          <span className="wedding-label">장소</span>
          <span className="wedding-value">{content.venueName}</span>
        </div>
        <div className="wedding-card" onClick={() => copy(content.address)} role="button" tabIndex={0}>
          <span className="wedding-label">주소</span>
          <span className="wedding-value">{content.address}</span>
        </div>
      </div>
      {content.pyeroenNote && <p className="wedding-note">{content.pyeroenNote}</p>}
    </Section>
  )
}

function Directions() {
  return (
    <Section className="directions">
      <h2 className="section-title">오시는 길</h2>
      <p className="directions-venue">{content.venueName}</p>
      <p className="directions-address">{content.address}</p>
      {content.parkingNote && <p className="directions-parking">{content.parkingNote}</p>}
      <div className="directions-buttons">
        <a href={content.kakaoMapUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
          카카오맵으로 보기
        </a>
        <a href={content.naverMapUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
          네이버 지도로 보기
        </a>
      </div>
    </Section>
  )
}

function Contact() {
  const { groom, bride } = content
  return (
    <Section className="contact">
      <h2 className="section-title">연락처</h2>
      <p className="contact-text">참석 여부나 문의 사항은 연락 주시면 감사하겠습니다.</p>
      <div className="contact-list">
        <a href={`tel:${groom.telRaw}`} className="contact-item">
          <span className="contact-name">신랑 {groom.name}</span>
          <span className="contact-tel">{groom.tel}</span>
        </a>
        <a href={`tel:${bride.telRaw}`} className="contact-item">
          <span className="contact-name">신부 {bride.name}</span>
          <span className="contact-tel">{bride.tel}</span>
        </a>
      </div>
      {content.accountNote && <div className="contact-account">{content.accountNote}</div>}
    </Section>
  )
}

function App() {
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(0)

  const openLightbox = (index) => {
    setLightboxIndex(index)
    setLightboxOpen(true)
  }

  return (
    <main className="app">
      <Hero onImageClick={openLightbox} />
      <Intro onImageClick={openLightbox} />
      <WeddingInfo />
      <Directions />
      <Contact />
      <Section className="comments">
        <h2 className="section-title">축하 메시지</h2>
        <Giscus />
      </Section>
      <Lightbox
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        images={galleryImages}
        currentIndex={lightboxIndex}
        onIndexChange={setLightboxIndex}
      />
    </main>
  )
}

export default App
