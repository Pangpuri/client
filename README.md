# MiniERP 

ระบบ storefront แนวไซไฟที่ปังพัฒนาขึ้นเพื่อโชว์ความสามารถด้าน **Full‑stack Development**  
ใช้ **React/Next.js + Supabase** ครบทั้งฝั่ง frontend และ backend พร้อมระบบจัดการสินค้าและผู้ใช้

---

## 🚀 Features

### Product Management
- เพิ่มสินค้าใหม่ (Add Product)
- แก้ไขข้อมูลสินค้า (Edit Product)
- ลบสินค้า (Delete Product)
- ค้นหาและกรองสินค้าแบบ Real‑time
- แสดงสถิติ: จำนวนสินค้า, สินค้าคงเหลือน้อย, มูลค่ารวมคลังสินค้า

### User Management
- เพิ่มผู้ใช้ใหม่ (Add User)
- แก้ไขข้อมูลผู้ใช้ (Edit User)
- ลบผู้ใช้ (Delete User)
- แสดงสิทธิ์การใช้งานด้วย Role Badge (Admin / User)

### UI/UX
- ใช้ **TailwindCSS** + custom components
- Responsive design รองรับทั้ง Desktop และ Mobile
- Loading state, error handling, และ notification ที่ชัดเจน

---

## 🛠 Tech Stack

- **Frontend:** React, Next.js, React Router, TailwindCSS, React Icons  
- **Backend:** Supabase (Database + Auth)  
- **State Management:** React Hooks (`useState`, `useEffect`)  
- **Deployment:** Netlify / Vercel  

---

## 📂 Project Structure

npm install

VITE_SUPABASE_URL=your-url
VITE_SUPABASE_ANON_KEY=your-key

npm run dev
