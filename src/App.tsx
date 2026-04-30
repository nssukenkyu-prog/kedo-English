import { Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { LandingPage } from './pages/LandingPage';
import { HomePage } from './pages/HomePage';
import { PracticePage } from './pages/PracticePage';
import { ResultPage } from './pages/ResultPage';
import { HistoryPage } from './pages/HistoryPage';
import { ReviewPage } from './pages/ReviewPage';

export default function App(){return <Routes><Route element={<Layout/>}><Route path='/' element={<LandingPage/>}/><Route path='/home' element={<HomePage/>}/><Route path='/practice' element={<PracticePage/>}/><Route path='/result' element={<ResultPage/>}/><Route path='/history' element={<HistoryPage/>}/><Route path='/review' element={<ReviewPage/>}/><Route path='*' element={<Navigate to='/'/>}/></Route></Routes>;}
