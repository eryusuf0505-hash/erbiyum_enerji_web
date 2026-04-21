"use server";

import fs from "fs";
import path from "path";

export type Testimonial = {
  id: string;
  name: string;
  company: string;
  image: string;
  text: string;
  rating: number;
  createdAt: number;
};

const dataDir = path.join(process.cwd(), "data");
const filePath = path.join(dataDir, "comments.json");

function ensureFileExists() {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, JSON.stringify([]));
  }
}

export async function getComments(): Promise<Testimonial[]> {
  try {
    ensureFileExists();
    const data = fs.readFileSync(filePath, "utf-8");
    const comments = JSON.parse(data) as Testimonial[];
    // En yeni yorumlar en üstte görünsün diye sıralıyoruz
    return comments.sort((a, b) => b.createdAt - a.createdAt);
  } catch (error) {
    console.error("Error reading comments:", error);
    return [];
  }
}

export async function addComment(data: { name: string; company: string; text: string; rating: number }) {
  try {
    ensureFileExists();
    const currentComments = await getComments();
    
    const newComment: Testimonial = {
      ...data,
      id: Math.random().toString(36).substring(2, 9),
      createdAt: Date.now(),
      image: `https://ui-avatars.com/api/?name=${encodeURIComponent(data.name)}&background=random&color=fff&size=150`,
    };
    
    currentComments.push(newComment);
    fs.writeFileSync(filePath, JSON.stringify(currentComments, null, 2));
    
    return { success: true, comment: newComment };
  } catch (error) {
    console.error("Error writing comment:", error);
    return { success: false, error: "Yorum eklenirken bir hata oluştu" };
  }
}

// Admin Silme Özelliği
export async function deleteComment(id: string, adminPass: string) {
  // Basit bir admin şifresi kontrolü (Gerçek projelerde çevre değişkeni (env) kullanılır)
  if (adminPass !== "admin123") {
    return { success: false, error: "Yanlış şifre! Yetkisiz işlem." };
  }

  try {
    ensureFileExists();
    const currentComments = await getComments();
    
    const updatedComments = currentComments.filter(c => c.id !== id);
    fs.writeFileSync(filePath, JSON.stringify(updatedComments, null, 2));
    
    return { success: true };
  } catch (error) {
    console.error("Error deleting comment:", error);
    return { success: false, error: "Yorum silinirken bir hata oluştu" };
  }
}
