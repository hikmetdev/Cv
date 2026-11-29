import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

test('renders portfolio sections, project details, and downloadable CV link', () => {
  render(<App />);

  expect(screen.getByRole('heading', { name: /Hikmet Alanlı/i, level: 1 })).toBeInTheDocument();
  expect(document.querySelector('#experience')).toBeInTheDocument();
  expect(document.querySelector('#skills')).toBeInTheDocument();
  expect(document.querySelector('#projects')).toBeInTheDocument();
  expect(document.querySelector('.hero-avatar-col .artwork-caption')).not.toBeInTheDocument();
  expect(document.querySelector('.project-card .artwork-caption')).toBeInTheDocument();
  ['Yapay Zekâ', 'Robotik', 'Bilgisayarlı Görü', 'Backend', 'Yazılım Mühendisliği'].forEach(name => {
    expect(screen.getByRole('heading', { name })).toBeInTheDocument();
  });
  expect(document.querySelectorAll('.project-card')).toHaveLength(6);
  const cvLink = screen.getByRole('link', { name: 'CV PDF dosyasını indir' });
  expect(cvLink).toHaveAttribute('href', expect.stringMatching(/cv\.pdf$/i));
  expect(cvLink).toHaveAttribute('download', 'Hikmet_Alanli_CV.pdf');
  expect(screen.getByRole('link', { name: '+90 531 451 53 30' })).toHaveAttribute('href', 'tel:+905314515330');
  expect(screen.getByRole('link', { name: 'halanli025@gmail.com' })).toHaveAttribute('href', 'mailto:halanli025@gmail.com');
  expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', 'https://github.com/hikmetdev');
  expect(screen.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('target', '_blank');
  expect(screen.getByText(/Gerçek araca veya telemetri bağlantısı yoktur/)).toBeInTheDocument();

  fireEvent.click(document.querySelector('.project-card'));
  expect(screen.getByRole('dialog')).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Proje Amacı' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Kişisel Katkı' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Test ve Doğrulama' })).toBeInTheDocument();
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
