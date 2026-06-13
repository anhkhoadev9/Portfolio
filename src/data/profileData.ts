import type { Profile, SkillCategory, Project, BlogPost } from '../types';
import avatarImg from '../assets/avatar.png';

// Import project images
import proj1Img from '../assets/projects/systemqueue.jpg';
import proj2Img from '../assets/projects/clothing.jpg';
import proj3Img from '../assets/projects/workmanagement.jpeg';

export const profileData: Profile = {
  name: "Huỳnh Anh Khoa",
  role: "Backend Developer",
  tagline: "Thiết kế & phát triển các hệ thống RESTful API hiệu năng cao với ASP.NET Core, Clean Architecture và Docker.",
  bio: "Tôi là một Lập trình viên Backend chuyên ngành Công nghệ phần mềm tốt nghiệp từ Đại học Đồng Tháp. Định hướng phát triển chuyên sâu của tôi là về công nghệ .NET và ngôn ngữ C#. Tôi có kinh nghiệm thực tế trong việc thiết kế hệ thống theo mô hình Clean Architecture (4-layer), áp dụng mẫu thiết kế CQRS (MediatR), và xây dựng các tính năng thời gian thực (real-time) sử dụng SignalR. Tôi luôn hướng tới việc viết mã nguồn sạch (clean code), áp dụng nguyên lý SOLID, tối ưu truy vấn cơ sở dữ liệu và triển khai ứng dụng ổn định trên production.",
  avatar: avatarImg,
  resumeUrl: "/resume.pdf", // Matches public/resume.pdf
  location: "Đồng Tháp, Việt Nam",
  phone: "0934378953",
  socialLinks: {
    github: "https://github.com/anhkhoadev9",
    linkedin: "https://linkedin.com/in/huynhanhkhoa3004", // Placeholder
    email: "mailto:huynhanhkhoa30042019@gmail.com"
  },
  stats: [
    { value: "3.14/4", label: "GPA Đại học" },
    { value: "SignalR", label: "Truyền thông Real-time" },
    { value: "CQRS", label: "Tách biệt Command/Query" },
    { value: "Clean", label: "Architecture (4-layer)" }
  ]
};

export const skillsData: SkillCategory[] = [
  {
    category: "Ngôn ngữ & Backend",
    skills: [
      { name: "C# / .NET", level: 85 },
      { name: "ASP.NET Core Web API", level: 88 },
      { name: "SignalR (Real-time)", level: 82 },
      { name: "Entity Framework Core", level: 85 },
      { name: "JavaScript", level: 75 }
    ]
  },
  {
    category: "Cơ sở dữ liệu & Công cụ",
    skills: [
      { name: "PostgreSQL", level: 80 },
      { name: "SQL Server", level: 80 },
      { name: "Docker", level: 78 },
      { name: "Git / GitHub", level: 85 },
      { name: "Postman", level: 88 }
    ]
  },
  {
    category: "Kiến trúc & Nguyên lý",
    skills: [
      { name: "Clean Architecture", level: 82 },
      { name: "SOLID Principles", level: 80 },
      { name: "CQRS & MediatR", level: 75 },
      { name: "JWT (Refresh Token)", level: 80 }
    ]
  }
];

export const projectsData: Project[] = [
  {
    id: "queue-management-system",
    title: "Hệ thống điều phối hàng đợi (Queue Management System)",
    description: "Hệ thống điều phối hàng đợi thời gian thực phục vụ kiosk lấy số, màn hình hiển thị hàng đợi và bảng điều khiển cho giao dịch viên.",
    longDescription: "Một hệ thống điều phối hàng đợi thời gian thực toàn diện được xây dựng bằng ASP.NET Core và React, áp dụng mô hình Clean Architecture (4 lớp) và mẫu thiết kế CQRS để phục vụ các dịch vụ công cộng cần xếp hàng lấy số.",
    tags: ["C#", "ASP.NET Core", "SignalR", "Clean Architecture", "PostgreSQL", "React", "MediatR"],
    category: "Fullstack",
    image: proj1Img,
    demoUrl: "https://queue-management-ui.vercel.app/kiosk",
    githubUrl: "https://github.com/anhkhoadev9/QueueManagement",
    challenge: "Đồng bộ hóa trạng thái số thứ tự xếp hàng giữa kiosk lấy số, màn hình hiển thị hàng đợi của khách và bảng điều khiển của giao dịch viên theo thời gian thực mà không gây xung đột dữ liệu.",
    solution: "Sử dụng SignalR để tạo kết nối WebSocket thời gian thực giữa các client và server backend. Áp dụng kiến trúc Clean Architecture tách biệt logic nghiệp vụ, kết hợp CQRS (MediatR) để tối ưu việc đọc/ghi dữ liệu hàng đợi. Sử dụng PostgreSQL trên Supabase và triển khai Repository + Unit of Work.",
    result: "Hệ thống điều phối hàng đợi hoạt động mượt mà thời gian thực dưới 50ms trễ đồng bộ. Triển khai thành công bản fullstack hoàn chỉnh lên Render (Backend), Vercel (Frontend React) và Supabase (Database PostgreSQL)."
  },
 {
  id: "clothingstore-api",
  title: "E-Commerce Clothing Store Web API",
  description: "Hệ thống RESTful API bán quần áo trực tuyến sử dụng ASP.NET Core, SQL Server, hỗ trợ giỏ hàng, thanh toán và phân quyền người dùng.",
  longDescription: "Dự án xây dựng hệ thống backend API hoàn chỉnh cho cửa hàng thời trang trực tuyến. Cung cấp các dịch vụ quản lý sản phẩm (quần áo), danh mục, giỏ hàng, xác thực người dùng bằng JWT và tích hợp cổng thanh toán.",
  tags: ["C#", "ASP.NET Core API", "SQL Server", "EF Core", "JWT", "Swagger"],
  category: "Backend",
  image: proj2Img,
  githubUrl: "https://github.com/anhkhoadev9/ClothingStore",
  challenge: "Đảm bảo bảo mật thông tin người dùng và quản lý phân quyền (Admin/Customer) chặt chẽ cho các API quản lý sản phẩm, đơn hàng và thanh toán.",
  solution: "Xây dựng hệ thống Authentication & Authorization sử dụng JSON Web Token (JWT) kết hợp Refresh Token để tăng cường bảo mật, đồng thời thiết kế role-based access control (RBAC) cho từng nhóm người dùng."
},
  {
  id: "task-management-api",
  title: "Task Management Web API",
  description: "Hệ thống quản lý công việc cho cá nhân và nhóm, hỗ trợ tạo task, phân công, theo dõi tiến độ và báo cáo hiệu suất.",
  longDescription: "Dự án xây dựng hệ thống backend API quản lý công việc giúp cá nhân và team theo dõi tiến độ công việc hiệu quả. Hỗ trợ tạo và phân công task, quản lý trạng thái (To-do, In Progress, Done), theo dõi deadline và báo cáo tiến độ. Áp dụng Clean Architecture (4 lớp) và nguyên lý SOLID để đảm bảo hệ thống dễ mở rộng và bảo trì.",
  tags: ["C#", "ASP.NET Core", "Clean Architecture", "PostgreSQL", "Docker", "CQRS"],
  category: "Backend",
  image: proj3Img,
  githubUrl: "https://github.com/anhkhoadev9/WorkManagement",
  challenge: "Thiết kế hệ thống quản lý công việc có khả năng mở rộng, dễ bảo trì và đảm bảo các module không phụ thuộc chặt chẽ vào nhau, đồng thời hỗ trợ nhiều luồng xử lý task khác nhau.",
  solution: "Áp dụng Clean Architecture (4-layer: API, Application, Domain, Infrastructure) để tách biệt rõ ràng các tầng. Sử dụng CQRS để phân tách xử lý đọc/ghi, kết hợp Dependency Inversion giúp giảm coupling và tăng khả năng test, mở rộng hệ thống."
}
];

export const blogData: BlogPost[] = [
  {
    id: "optimize-efcore-performance",
    title: "Tối ưu hóa hiệu năng truy vấn cơ sở dữ liệu với Entity Framework Core",
    excerpt: "Những kỹ thuật chuyên sâu giúp cải thiện tốc độ truy vấn cơ sở dữ liệu, tránh lỗi N+1 query và tối ưu hóa bộ nhớ đệm (caching) trong EF Core.",
    content: `Entity Framework Core (EF Core) là một ORM cực kỳ mạnh mẽ và phổ biến trong hệ sinh thái .NET. Tuy nhiên, nếu không nắm vững cơ chế hoạt động của nó, bạn rất dễ viết ra những câu lệnh LINQ tạo ra các truy vấn SQL kém hiệu quả, gây chậm hệ thống. Dưới đây là các kỹ thuật thực chiến mà tôi khuyên dùng.

## 1. Tránh lỗi truy vấn N+1 (N+1 Query Problem)
Lỗi N+1 xảy ra khi bạn tải một danh sách dữ liệu và lặp qua từng phần tử để tải dữ liệu liên quan ở một bảng khác. EF Core sẽ tạo ra 1 truy vấn ban đầu và N truy vấn bổ sung sau đó.
* **Giải pháp:** Sử dụng \`Include()\` để kích hoạt Eager Loading (tải trước dữ liệu liên quan bằng câu lệnh JOIN trong SQL):
\`\`\`csharp
// Eager Loading để lấy thông tin Đơn hàng kèm danh sách sản phẩm chi tiết
var orders = await _context.Orders
    .Include(o => o.OrderItems)
    .ToListAsync();
\`\`\`

## 2. Sử dụng AsNoTracking cho các truy vấn chỉ đọc (Read-only)
Mặc định, EF Core sẽ theo dõi (track) tất cả các thực thể được tải lên để phát hiện thay đổi khi bạn gọi \`SaveChanges()\`. Việc theo dõi này tiêu tốn nhiều bộ nhớ RAM và CPU.
* **Giải pháp:** Đối với các API chỉ lấy dữ liệu hiển thị (Read-only), hãy tắt tính năng theo dõi:
\`\`\`csharp
var products = await _context.Products
    .AsNoTracking()
    .ToListAsync();
\`\`\`

## 3. Chỉ lấy những trường dữ liệu cần thiết (Projection)
Thay vì tải toàn bộ các cột từ bảng cơ sở dữ liệu vào bộ nhớ, hãy sử dụng \`Select()\` để lấy ra đúng những trường giao diện cần hiển thị (trả về DTO):
\`\`\`csharp
var productDtos = await _context.Products
    .AsNoTracking()
    .Select(p => new ProductDto 
    {
        Id = p.Id,
        Name = p.Name,
        Price = p.Price
    })
    .ToListAsync();
\`\`\`

## 4. Sử dụng Split Queries cho các câu lệnh Join phức tạp
Khi bạn \`Include\` nhiều bảng quan hệ một-nhiều, EF Core sẽ tạo ra một câu lệnh SQL JOIN khổng lồ, dẫn đến hiện tượng bùng nổ dữ liệu trùng lặp (cartesian explosion).
* **Giải pháp:** Sử dụng \`AsSplitQuery()\` để EF Core tách thành các câu lệnh SQL riêng biệt nhưng tối ưu hơn:
\`\`\`csharp
var department = await _context.Departments
    .Include(d => d.Employees)
    .Include(d => d.Projects)
    .AsSplitQuery()
    .FirstOrDefaultAsync(d => d.Id == id);
\`\`\`

Áp dụng đồng bộ các quy tắc trên giúp giảm thời gian phản hồi của các API truy vấn thông tin trong các dự án của tôi xuống dưới **50ms** và giảm tải đáng kể cho Database Server.`,
    date: "10 Tháng 6, 2026",
    readTime: "5 phút đọc",
    category: "Backend"
  },
  {
    id: "clean-architecture-dotnet",
    title: "Tại sao nên áp dụng Clean Architecture trong dự án ASP.NET Core?",
    excerpt: "Tìm hiểu cấu trúc Clean Architecture (4 lớp), cách phân chia module và cách viết mã nguồn độc lập với các công nghệ bên ngoài.",
    content: `Khi bắt đầu xây dựng một dự án phần mềm, câu hỏi lớn nhất luôn là: Làm thế nào để thiết kế một hệ thống dễ bảo trì, dễ viết test và dễ thay đổi công nghệ (ví dụ đổi cơ sở dữ liệu hoặc thư viện bên ngoài) sau này? Câu trả lời chính là **Clean Architecture** (Kiến trúc sạch).

## Cấu trúc 4 lớp của Clean Architecture
Clean Architecture chia hệ thống thành các lớp đồng tâm, với quy tắc cốt lõi: **Sự phụ thuộc chỉ được hướng vào trong**. Các lớp bên trong không được biết bất cứ thông tin gì về các lớp bên ngoài.

1. **Domain Layer (Lớp lõi nghiệp vụ):**
   * Nằm ở trung tâm hệ thống.
   * Chứa các Entity, Value Objects, Domain Exceptions và Interfaces nghiệp vụ.
   * Hoàn toàn không phụ thuộc vào bất kỳ thư viện hoặc database nào.
2. **Application Layer (Lớp ứng dụng):**
   * Chứa các Use Cases, Command/Query Handlers (kết hợp với MediatR).
   * Định nghĩa các interface cho các dịch vụ bên ngoài (như Email, Database, Gateway).
   * Chỉ phụ thuộc vào Domain Layer.
3. **Infrastructure Layer (Lớp hạ tầng):**
   * Triển khai các interface được định nghĩa ở lớp Application (kết nối PostgreSQL/SQL Server, EF Core DbContext, gửi mail, lưu file AWS S3).
   * Phụ thuộc vào Application Layer.
4. **Web API / Presentation Layer (Lớp hiển thị):**
   * Điểm tiếp nhận request từ Client (Controllers, Minimal APIs).
   * Cấu hình dependency injection, middleware và bảo mật JWT.

## Tại sao Clean Architecture lại tối ưu?

* **Độc lập với Database:** Bạn có thể dễ dàng chuyển đổi từ SQL Server sang PostgreSQL mà không cần sửa bất kỳ dòng code nghiệp vụ nào trong tầng Domain hay Application.
* **Dễ dàng viết Unit Test:** Vì các lớp nghiệp vụ giao tiếp với cơ sở dữ liệu qua các interface (như \`IRepository\`), bạn có thể dễ dàng Mock các interface này để chạy kiểm thử mà không cần kết nối DB thật.
* **Tách biệt mối quan tâm (Separation of Concerns):** Mỗi lập trình viên có thể làm việc song song ở các tầng khác nhau mà không sợ xung đột code.

Khi triển khai dự án **Hệ thống điều phối hàng đợi (Queue Management System)**, việc áp dụng Clean Architecture đã giúp tôi duy trì codebase cực kỳ rõ ràng, phân định rạch ròi giữa logic lấy số và hạ tầng kết nối SignalR, giúp quá trình phát triển diễn ra vô cùng thuận lợi.`,
    date: "02 Tháng 6, 2026",
    readTime: "6 phút đọc",
    category: "Architecture"
  }
];
