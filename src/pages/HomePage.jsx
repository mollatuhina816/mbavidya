import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import RecruiterMarquee from '../components/RecruiterMarquee';
import CollegeExplorer from '../components/CollegeExplorer';
import PgdmSection from '../components/PgdmSection';
import GdpiSection from '../components/GdpiSection';
import InterviewPrepSection from '../components/InterviewPrepSection';
import ManagementTimesSection from '../components/ManagementTimesSection';
import TeachersOnBoardSection from '../components/TeachersOnBoardSection';
import OurPrideSection from '../components/OurPrideSection';
import GlobalMbaSection from '../components/GlobalMbaSection';
import CompetitorComparisonSection from '../components/CompetitorComparisonSection';
import FaqSection from '../components/FaqSection';
import Footer from '../components/Footer';

// Subpage Dynamic Viewer & College Detail Page
import SubpageView from '../components/SubpageView';
import CollegeDetailPage from '../components/CollegeDetailPage';

// Interactive Modals
import CollegeSearchModal from '../components/CollegeSearchModal';
import CounselingModal from '../components/CounselingModal';
import VideoModal from '../components/VideoModal';
import MagazineModal from '../components/MagazineModal';

import { useSiteData } from '../context/SiteDataContext';

const SUBPAGE_ROUTE_MAP = {
  'colleges-directory': '/colleges',
  'pgdm-executive': '/pgdm-executive',
  'gd-pi-prep': '/gd-pi-prep',
  'interview-suite': '/interview-suite',
  'management-times': '/management-times',
  'teachers-on-board': '/teachers-on-board',
  'our-pride': '/our-pride',
  'global-mba': '/global-mba'
};

export default function HomePage({ initialSubpage = null, isCollegeDetail = false }) {
  const navigate = useNavigate();
  const { slug } = useParams();
  const { colleges } = useSiteData();

  const [searchQuery, setSearchQuery] = useState('');
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [modalSearchTerm, setModalSearchTerm] = useState('');

  const [counselingOpen, setCounselingOpen] = useState(false);
  const [counselingData, setCounselingData] = useState({});

  const [videoOpen, setVideoOpen] = useState(false);
  const [videoData, setVideoData] = useState({ url: '', title: '' });

  const [magazineOpen, setMagazineOpen] = useState(false);
  const [selectedIssue, setSelectedIssue] = useState(null);

  const handleOpenSearchModal = (term = '') => {
    setModalSearchTerm(term);
    setSearchModalOpen(true);
  };

  const handleSelectCollege = (college) => {
    setSearchModalOpen(false);
    const collegeSlug =
      college?.slug ||
      String(college?.name || '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')
        .slice(0, 80);
    navigate(`/colleges/${collegeSlug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenCounseling = (data = {}) => {
    setCounselingData(data);
    setCounselingOpen(true);
  };

  const handleOpenVideo = (url, title) => {
    setVideoData({ url, title });
    setVideoOpen(true);
  };

  const handleOpenMagazine = (issue) => {
    setSelectedIssue(issue);
    setMagazineOpen(true);
  };

  const handleSelectCity = (cityName) => {
    handleOpenSearchModal(cityName);
  };

  const handleNavigateSubpage = (subpageId) => {
    const targetRoute = SUBPAGE_ROUTE_MAP[subpageId] || '/colleges';
    navigate(targetRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // ========================================================
  // 1. Dedicated Dynamic College Detail Route (/colleges/:slug)
  // ========================================================
  if (isCollegeDetail && slug) {
    const matchedCollege =
      colleges.find(
        (c) =>
          c.slug === slug ||
          String(c.id) === slug ||
          String(c.name || '')
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-+|-+$/g, '')
            .slice(0, 80) === slug
      ) || null;

    return (
      <div className="min-h-screen bg-[#ECEEF2] text-slate-900 flex flex-col font-['Plus_Jakarta_Sans',sans-serif]">
        <CollegeDetailPage
          college={matchedCollege}
          onBack={() => {
            navigate('/colleges');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onOpenCounseling={handleOpenCounseling}
          onOpenVideo={handleOpenVideo}
        />

        <CounselingModal
          isOpen={counselingOpen}
          onClose={() => setCounselingOpen(false)}
          initialData={counselingData}
        />

        <VideoModal
          isOpen={videoOpen}
          onClose={() => setVideoOpen(false)}
          videoUrl={videoData.url}
          title={videoData.title}
        />
      </div>
    );
  }

  // ========================================================
  // 2. Dynamic Institutional Subpages (/colleges, /teachers-on-board, etc.)
  // ========================================================
  if (initialSubpage) {
    return (
      <div className="min-h-screen bg-[#ECEEF2] text-slate-900 flex flex-col font-['Plus_Jakarta_Sans',sans-serif]">
        <SubpageView
          subpageId={initialSubpage}
          onBack={() => {
            navigate('/');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onOpenCounseling={handleOpenCounseling}
          onOpenVideo={handleOpenVideo}
          onOpenMagazine={handleOpenMagazine}
          onSelectCollege={handleSelectCollege}
        />

        <CounselingModal
          isOpen={counselingOpen}
          onClose={() => setCounselingOpen(false)}
          initialData={counselingData}
        />

        <VideoModal
          isOpen={videoOpen}
          onClose={() => setVideoOpen(false)}
          videoUrl={videoData.url}
          title={videoData.title}
        />

        <MagazineModal
          isOpen={magazineOpen}
          onClose={() => setMagazineOpen(false)}
          issue={selectedIssue}
          onOpenCounseling={handleOpenCounseling}
        />
      </div>
    );
  }

  // ========================================================
  // 3. Main Dynamic MBA Vidya Homepage (/)
  // ========================================================
  return (
    <div className="min-h-screen bg-[#ECEEF2] text-slate-900 flex flex-col font-['Plus_Jakarta_Sans',sans-serif] selection:bg-slate-900 selection:text-white">
      <Navbar
        onOpenCounseling={handleOpenCounseling}
        onNavigateSubpage={handleNavigateSubpage}
      />

      <main className="flex-1">
        <Hero
          onOpenSearchModal={handleOpenSearchModal}
          onOpenCounseling={handleOpenCounseling}
          onNavigateSubpage={handleNavigateSubpage}
        />

        <RecruiterMarquee />

        <CollegeExplorer
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onOpenCounseling={handleOpenCounseling}
          onOpenVideo={handleOpenVideo}
          onNavigateSubpage={handleNavigateSubpage}
          onSelectCollege={handleSelectCollege}
        />

        <PgdmSection
          onOpenCounseling={handleOpenCounseling}
          onNavigateSubpage={handleNavigateSubpage}
        />

        <GdpiSection
          onOpenCounseling={handleOpenCounseling}
          onNavigateSubpage={handleNavigateSubpage}
        />

        <InterviewPrepSection
          onOpenCounseling={handleOpenCounseling}
          onNavigateSubpage={handleNavigateSubpage}
        />

        <ManagementTimesSection
          onOpenMagazine={handleOpenMagazine}
          onOpenCounseling={handleOpenCounseling}
          onNavigateSubpage={handleNavigateSubpage}
        />

        <TeachersOnBoardSection
          onOpenCounseling={handleOpenCounseling}
          onNavigateSubpage={handleNavigateSubpage}
        />

        <OurPrideSection
          onOpenCounseling={handleOpenCounseling}
          onNavigateSubpage={handleNavigateSubpage}
        />

        <GlobalMbaSection
          onOpenCounseling={handleOpenCounseling}
          onNavigateSubpage={handleNavigateSubpage}
        />

        <CompetitorComparisonSection
          onOpenCounseling={handleOpenCounseling}
          onNavigateSubpage={handleNavigateSubpage}
        />

        <FaqSection onOpenCounseling={handleOpenCounseling} />
      </main>

      <Footer
        onOpenCounseling={handleOpenCounseling}
        onSelectCity={handleSelectCity}
        onNavigateSubpage={handleNavigateSubpage}
      />

      <CollegeSearchModal
        isOpen={searchModalOpen}
        onClose={() => setSearchModalOpen(false)}
        searchTerm={modalSearchTerm}
        onSearchTermChange={setModalSearchTerm}
        onSelectCollege={handleSelectCollege}
      />

      <CounselingModal
        isOpen={counselingOpen}
        onClose={() => setCounselingOpen(false)}
        initialData={counselingData}
      />

      <VideoModal
        isOpen={videoOpen}
        onClose={() => setVideoOpen(false)}
        videoUrl={videoData.url}
        title={videoData.title}
      />

      <MagazineModal
        isOpen={magazineOpen}
        onClose={() => setMagazineOpen(false)}
        issue={selectedIssue}
        onOpenCounseling={handleOpenCounseling}
      />
    </div>
  );
}
