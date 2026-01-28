
import { Project, ProjectCategory, Experience, Certificate } from './types';

export const COLORS = {
  background: '#121212',
  pink: '#FF007F',
  blue: '#00FFFF',
  lime: '#CCFF00',
  white: '#F5F5F5',
};

export const ADOBE_SKILLS = [
  { name: 'Photoshop', level: 95, color: '#31A8FF' },
  { name: 'Illustrator', level: 90, color: '#FF9A00' },
  { name: 'After Effects', level: 85, color: '#CF96FD' },
  { name: 'Premiere Pro', level: 80, color: '#EA77FF' },
  { name: 'InDesign', level: 75, color: '#FF3366' },
];

export const MOCK_PROJECTS: Project[] = [
  {
    id: '1',
    title: 'นีออน โอดีสซีย์',
    thumbnail: 'https://images.unsplash.com/photo-1614850523296-e8c0d973239e?q=80&w=1200&auto=format&fit=crop',
    category: ProjectCategory.BRANDING,
    content: 'อัตลักษณ์ทางภาพที่สมบูรณ์แบบสำหรับเทศกาลดนตรีแนว Cyberpunk เน้นการใช้สีที่ตัดกันสูงและตัวอักษรแนว Brutalist เพื่อสะท้อนถึงความเสื่อมโทรมของเมืองและความก้าวหน้าทางเทคโนโลยี',
    tools: ['Figma', 'Illustrator', 'After Effects'],
    createdAt: '2023-11-01',
    featured: true
  },
  {
    id: '2',
    title: 'ประสบการณ์ไหลลื่น',
    thumbnail: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1200&auto=format&fit=crop',
    category: ProjectCategory.UI_UX,
    content: 'อินเทอร์เฟซแอปมือถือเชิงทดลองที่ออกแบบมาเพื่อการนำทางที่ลื่นไหล ความท้าทายคือการเอาปุ่มแบบดั้งเดิมออกและพึ่งพาการโต้ตอบด้วยท่าทางทั้งหมด',
    tools: ['Figma', 'Framer'],
    createdAt: '2023-10-15',
    featured: true
  },
  {
    id: '3',
    title: 'ดิจิทัล บรูทัลลิซึม',
    thumbnail: 'https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?q=80&w=1200&auto=format&fit=crop',
    category: ProjectCategory.ILLUSTRATION,
    content: 'ชุดโปสเตอร์ที่สำรวจจุดตัดระหว่างสถาปัตยกรรมและการออกแบบกราฟิก 2 มิติ โปสเตอร์แต่ละใบใช้จานสีที่จำกัดเพียงสามสีเท่านั้น',
    tools: ['Photoshop', 'Procreate'],
    createdAt: '2024-01-20'
  }
];

export const MOCK_EXPERIENCES: Experience[] = [
  {
    id: 'e1',
    role: 'นักออกแบบผลิตภัณฑ์อาวุโส',
    company: 'VORTEX DIGITAL',
    period: '2022 - ปัจจุบัน',
    description: 'ผู้นำทีมระบบการออกแบบสำหรับเว็บแอปพลิเคชันขนาดใหญ่ นำรูปแบบ UI ที่เข้าถึงได้มาใช้และให้คำแนะนำแก่นักออกแบบรุ่นใหม่'
  },
  {
    id: 'e2',
    role: 'นักออกแบบ UI',
    company: 'NEON CREATIVE',
    period: '2020 - 2022',
    description: 'พัฒนาโซลูชันการสร้างแบรนด์และอินเทอร์เฟซสำหรับสตาร์ทอัพฟินเทค เน้นที่ Micro-interactions และการออกแบบที่ขับเคลื่อนด้วยประสิทธิภาพ'
  },
  {
    id: 'e3',
    role: 'นักวาดภาพประกอบอิสระ',
    company: 'ธุรกิจส่วนตัว',
    period: '2018 - 2020',
    description: 'สร้างสรรค์สินทรัพย์ภาพที่กำหนดเองสำหรับลูกค้าต่างประเทศในอุตสาหกรรมเกมและเทคโนโลยี'
  }
];

export const MOCK_CERTIFICATES: Certificate[] = [
  {
    id: 'c1',
    title: 'Google UX Design Professional',
    issuer: 'Google via Coursera',
    date: 'ม.ค. 2024',
    image: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?q=80&w=800&auto=format&fit=crop',
    link: '#'
  },
  {
    id: 'c2',
    title: 'Advanced Web Development',
    issuer: 'Meta / Meta Blueprint',
    date: 'พ.ย. 2023',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=800&auto=format&fit=crop',
    link: '#'
  },
  {
    id: 'c3',
    title: 'Certified Brutalist Expert',
    issuer: 'Design Institute of Chaos',
    date: 'ก.ย. 2023',
    image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?q=80&w=800&auto=format&fit=crop',
    link: '#'
  }
];
