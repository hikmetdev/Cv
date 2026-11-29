import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

test('renders portfolio sections, hero expertise areas, skills, and project detail modal template', () => {
  render(<App />);

  expect(screen.getByRole('heading', { name: /Hikmet Alanlı/i, level: 1 })).toBeInTheDocument();
  [
    'Autonomous Systems',
    'Robotics',
    'Artificial Intelligence',
    'Computer Vision',
    'Software Engineering'
  ].forEach(area => {
    expect(screen.getAllByText(area).length).toBeGreaterThan(0);
  });

  expect(document.querySelector('#projects')).toBeInTheDocument();
  expect(document.querySelector('#experience')).toBeInTheDocument();
  expect(document.querySelector('#skills')).toBeInTheDocument();
  expect(document.querySelector('#education')).toBeInTheDocument();
  expect(document.querySelector('.hero-avatar-col .artwork-caption')).not.toBeInTheDocument();
  expect(document.querySelector('.project-card .artwork-caption')).toBeInTheDocument();

  [
    'Programlama',
    'Backend',
    'Frontend',
    'Robotics',
    'Simulation',
    'Computer Vision',
    'AI',
    'Tools'
  ].forEach(name => {
    expect(screen.getByRole('heading', { name })).toBeInTheDocument();
  });

  // Ensure all 8 engineering projects render, including SİHA, İKA, Smart Security, Digital Twin, and ÜniMaliyet
  expect(document.querySelectorAll('.project-card')).toHaveLength(8);
  expect(screen.getAllByText(/TEKNOFEST Savaşan İHA \/ SİHA/i).length).toBeGreaterThan(0);
  expect(screen.getAllByText(/İKA – İnsansız Kara Aracı/i).length).toBeGreaterThan(0);
  expect(screen.getAllByText(/Yapay Zekâ Destekli Akıllı Güvenlik Sistemi/i).length).toBeGreaterThan(0);
  expect(screen.getAllByText(/ÜniMaliyet/i).length).toBeGreaterThan(0);

  // Experience & team contributions
  expect(screen.getByText(/ANAYURT SAVUNMA VE TEKNOLOJİ/i)).toBeInTheDocument();
  expect(screen.getByText(/CAPSULE OMEGA İHA ÇALIŞMALARI/i)).toBeInTheDocument();
  expect(screen.getByText(/SÜİAT-SİHA TAKIMI/i)).toBeInTheDocument();

  // CV download & contact links
  const cvLink = screen.getByRole('link', { name: 'CV PDF dosyasını indir' });
  expect(cvLink).toHaveAttribute('href', expect.stringMatching(/cv\.pdf$/i));
  expect(cvLink).toHaveAttribute('download', 'Hikmet_Alanli_CV.pdf');
  expect(screen.getByRole('link', { name: '+90 531 451 53 30' })).toHaveAttribute('href', 'tel:+905314515330');
  expect(screen.getByRole('link', { name: 'halanli025@gmail.com' })).toHaveAttribute('href', 'mailto:halanli025@gmail.com');
  expect(screen.getAllByRole('link', { name: 'GitHub' }).length).toBeGreaterThanOrEqual(2);
  expect(screen.getAllByRole('link', { name: 'LinkedIn' }).length).toBeGreaterThanOrEqual(2);
  expect(screen.getByText(/Gerçek araca veya telemetri bağlantısı yoktur/)).toBeInTheDocument();

  // Open first project (SİHA) and verify unified 10-part template sections
  fireEvent.click(document.querySelector('.project-card'));
  expect(screen.getByRole('dialog')).toBeInTheDocument();
  [
    'Proje Amacı',
    'Çözdüğü Problem',
    'Kişisel Katkı',
    'Sistem Mimarisi',
    'Yazılım ve Algoritma Detayları',
    'Geliştirme Süreci',
    'Test ve Simülasyon Sonuçları',
    'Proje Görselleri ve Videoları',
    'Kullanılan Teknolojiler'
  ].forEach(sectionTitle => {
    expect(screen.getByRole('heading', { name: sectionTitle })).toBeInTheDocument();
  });
  expect(screen.getByText(/projeye özel depo bağlantısı paylaşılmamış/)).toBeInTheDocument();

  fireEvent.keyDown(window, { key: 'Escape' });
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
});

test('language switch updates document language and navigation', () => {
  render(<App />);

  fireEvent.click(screen.getByRole('button', { name: 'EN' }));
  expect(document.documentElement.lang).toBe('en');
  expect(document.title).toContain('Aerospace, AI & Robotics');
  expect(screen.getByRole('link', { name: 'Explore Projects' })).toBeInTheDocument();
  expect(screen.getByText(/No live vehicle or telemetry connection/)).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'TR' }));
  expect(document.documentElement.lang).toBe('tr');
});

test('mobile navigation opens and closes after selecting a destination', () => {
  render(<App />);
  const toggle = screen.getByRole('button', { name: 'Menüyü aç' });
  fireEvent.click(toggle);
  expect(toggle).toHaveAttribute('aria-expanded', 'true');
  fireEvent.click(screen.getByRole('link', { name: 'Projeler' }));
  expect(toggle).toHaveAttribute('aria-expanded', 'false');
});

test('simulator pauses, resumes, resets, and switches between vehicle modes', () => {
  render(<App />);

  fireEvent.click(screen.getByRole('button', { name: 'Senaryoyu Duraklat' }));
  expect(screen.getByRole('button', { name: 'Senaryoyu Başlat' })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Senaryoyu Başlat' }));
  expect(screen.getByRole('button', { name: 'Senaryoyu Duraklat' })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Senaryoyu Sıfırla' }));
  expect(screen.getByText(/Senaryo sıfırlandı/)).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: /İKA \(ROS2 ve LiDAR\)/ }));
  expect(screen.getByText('LİDAR MENZİLİ')).toBeInTheDocument();
  expect(screen.getByText('360° TARAMA · SİMÜLE')).toBeInTheDocument();
});
