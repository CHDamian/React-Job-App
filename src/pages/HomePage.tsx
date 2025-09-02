import Hero from '../components/Hero';
import HeroCards from '../components/HeroCards';
import JobListings from '../components/JobListings';
import ViewAllJobs from '../components/ViewAllJobs';

const HomePage = () => {
  return (
    <>
      <Hero title='Test Title' subtitle='This is the subtitle'/>
      <HeroCards />
      <JobListings isHome={true}/>
      <ViewAllJobs />
    </>
  )
}

export default HomePage
