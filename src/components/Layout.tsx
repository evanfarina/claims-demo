import Header from './Header';
import Sidebar from './Sidebar';
import MainContent from './MainContent';

export default function () {
  return (
    <div>
      <div className="mb-4">
        <Header />
      </div>
      <div className="flex justify-between">
        <div className="w-48">
          <Sidebar />
        </div>
        <MainContent />
      </div>
    </div>
  )
}