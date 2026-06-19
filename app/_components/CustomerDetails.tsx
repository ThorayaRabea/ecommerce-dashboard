import { Box, Typography, Avatar } from "@mui/material";
import { Copy } from "lucide-react";
import type { User } from "@/interfaces/home";

export default function CustomerDetails({ user }: { user: User }) {
  const displayName = `${user.firstName} ${user.lastName}`;
  const email = user.email;
  const phone = user.phone;
  const address = user.address ? `${user.address.address}, ${user.address.city}` : "123 Main St, NY";
  const orders = Math.floor(1 + ((user.id * 7) % 20));

  return (
    <Box sx={{ bgcolor: "var(--bg-paper)", borderRadius: "8px", boxShadow: "0px 1px 3px 0px rgba(0,0,0,0.2)", p: 2.5, display: "flex", flexDirection: "column", gap: 2 }}>

      {/* Avatar + Name */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
        <Avatar src={user.image} sx={{ width: 56, height: 56 }} />
        <Box>
          <Typography sx={{ fontSize: "16px", fontWeight: 700, color: "var(--text-primary)" }}>{displayName}</Typography>
          <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
            <Typography sx={{ fontSize: "12px", color: "var(--text-secondary)" }}>{email}</Typography>
            <Copy size={14} color="var(--text-secondary)" style={{ cursor: "pointer" }} />
          </Box>
        </Box>
      </Box>

      {/* Customer Info */}
      <Typography sx={{ fontSize: "13px", color: "var(--text-secondary)", fontWeight: 500 }}>Customer Info</Typography>
      <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, border: "1px solid #E5E7EB", borderRadius: "8px", px: 2, py: 1 }}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M15.2267 12.3577L13.3886 12.1479C13.1725 12.1225 12.9534 12.1464 12.7478 12.2179C12.5423 12.2893 12.3556 12.4064 12.2018 12.5604L10.8702 13.8919C8.81596 12.8469 7.14619 11.1771 6.10115 9.1229L7.43996 7.78409C7.75114 7.47291 7.90311 7.0387 7.85246 6.59726L7.64259 4.77359C7.60171 4.4205 7.43234 4.09479 7.16674 3.85856C6.90115 3.62233 6.55792 3.4921 6.20247 3.49268H4.9505C4.13275 3.49268 3.45249 4.17294 3.50315 4.99069C3.8867 11.1709 8.82942 16.1064 15.0024 16.4899C15.8202 16.5406 16.5004 15.8603 16.5004 15.0426V13.7906C16.5077 13.0597 15.9577 12.4446 15.2267 12.3577Z" fill="#023337"/>
          </svg>
          <Typography sx={{ fontSize: "14px", color: "var(--text-primary)" }}>{phone}</Typography>
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, border: "1px solid #E5E7EB", borderRadius: "8px", px: 2, py: 1 }}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9.99984 9.58317C9.4473 9.58317 8.9174 9.36368 8.5267 8.97298C8.136 8.58228 7.9165 8.05237 7.9165 7.49984C7.9165 6.9473 8.136 6.4174 8.5267 6.0267C8.9174 5.636 9.4473 5.4165 9.99984 5.4165C10.5524 5.4165 11.0823 5.636 11.473 6.0267C11.8637 6.4174 12.0832 6.9473 12.0832 7.49984C12.0832 7.77342 12.0293 8.04433 11.9246 8.29709C11.8199 8.54986 11.6664 8.77952 11.473 8.97298C11.2795 9.16643 11.0499 9.31989 10.7971 9.42459C10.5443 9.52928 10.2734 9.58317 9.99984 9.58317ZM9.99984 1.6665C8.45274 1.6665 6.96901 2.28109 5.87505 3.37505C4.78109 4.46901 4.1665 5.95274 4.1665 7.49984C4.1665 11.8748 9.99984 18.3332 9.99984 18.3332C9.99984 18.3332 15.8332 11.8748 15.8332 7.49984C15.8332 5.95274 15.2186 4.46901 14.1246 3.37505C13.0307 2.28109 11.5469 1.6665 9.99984 1.6665Z" fill="#023337"/>
          </svg>
          <Typography sx={{ fontSize: "14px", color: "var(--text-primary)" }}>{address}</Typography>
        </Box>
      </Box>

      {/* Social Media */}
      <Typography sx={{ fontSize: "13px", color: "var(--text-secondary)", fontWeight: 500 }}>Social Media</Typography>
      <Box sx={{ display: "flex", gap: 1 }}>
        <Box sx={{ width: 32, height: 32, borderRadius: "8px", bgcolor: "var(--bg-subtle)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="0.5" y="0.5" width="23" height="23" rx="3.5" stroke="#D1D5DB"/>
            <rect x="4" y="4" width="16" height="16" rx="4" fill="url(#p1)"/>
            <path d="M12 5.75c-1.697 0-1.91.007-2.576.038-.666.03-1.12.136-1.517.29-.412.16-.76.374-1.108.721-.348.348-.562.696-.722 1.107-.155.398-.26.852-.29 1.517-.03.667-.038.88-.038 2.577 0 1.698.008 1.91.038 2.577.03.665.135 1.12.29 1.517.16.411.374.76.722 1.107.347.348.696.562 1.107.722.398.155.852.26 1.517.29.667.03.88.038 2.577.038 1.697 0 1.91-.008 2.576-.038.666-.03 1.121-.135 1.518-.29.411-.16.76-.374 1.107-.722.348-.347.562-.696.722-1.107.154-.397.26-.852.29-1.517.03-.667.038-.88.038-2.577 0-1.697-.008-1.91-.038-2.577-.03-.665-.136-1.12-.29-1.517-.16-.411-.374-.76-.722-1.107-.348-.348-.696-.562-1.108-.722-.397-.155-.852-.26-1.517-.29C13.91 5.757 13.697 5.75 12 5.75z" fill="#fff"/>
            <circle cx="17.2" cy="6.8" r="1.25" fill="#fff"/>
            <path d="M12 15.25a3.25 3.25 0 100-6.5 3.25 3.25 0 000 6.5z" fill="#fff"/>
            <defs>
              <radialGradient id="p1" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="rotate(-45 12 12) scale(8)">
                <stop stopColor="#FED976"/>
                <stop offset=".5" stopColor="#F58529"/>
                <stop offset="1" stopColor="#DD2A7B"/>
              </radialGradient>
            </defs>
          </svg>
        </Box>
        <Box sx={{ width: 32, height: 32, borderRadius: "8px", bgcolor: "var(--bg-subtle)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="0.5" y="0.5" width="23" height="23" rx="3.5" stroke="#D1D5DB"/>
            <path d="M18.2222 4C18.6937 4 19.1459 4.1873 19.4793 4.5207C19.8127 4.8541 20 5.30628 20 5.77778V18.2222C20 18.6937 19.8127 19.1459 19.4793 19.4793C19.1459 19.8127 18.6937 20 18.2222 20H5.77778C5.30628 20 4.8541 19.8127 4.5207 19.4793C4.1873 19.1459 4 18.6937 4 18.2222V5.77778C4 5.30628 4.1873 4.8541 4.5207 4.5207C4.8541 4.1873 5.30628 4 5.77778 4H18.2222ZM17.7778 17.7778V13.0667C17.7778 12.2981 17.4725 11.5611 16.929 11.0176C16.3856 10.4742 15.6485 10.1689 14.88 10.1689C14.1244 10.1689 13.2444 10.6311 12.8178 11.3244V10.3378H10.3378V17.7778H12.8178V13.3956C12.8178 12.7111 13.3689 12.1511 14.0533 12.1511C14.3834 12.1511 14.6999 12.2822 14.9333 12.5156C15.1667 12.749 15.2978 13.0655 15.2978 13.3956V17.7778H17.7778ZM7.44889 8.94222C7.84495 8.94222 8.22478 8.78489 8.50484 8.50484C8.78489 8.22478 8.94222 7.84495 8.94222 7.44889C8.94222 6.62222 8.27556 5.94667 7.44889 5.94667C7.05047 5.94667 6.66838 6.10494 6.38666 6.38666C6.10494 6.66838 5.94667 7.05047 5.94667 7.44889C5.94667 8.27556 6.62222 8.94222 7.44889 8.94222ZM8.68444 17.7778V10.3378H6.22222V17.7778H8.68444Z" fill="#6467F2"/>
          </svg>
        </Box>
        <Box sx={{ width: 32, height: 32, borderRadius: "8px", bgcolor: "var(--bg-subtle)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="0.5" y="0.5" width="23" height="23" rx="3.5" stroke="#D1D5DB"/>
            <path d="M20 7.04779C19.3987 7.30866 18.7627 7.48112 18.112 7.55978C18.7985 7.14964 19.313 6.50441 19.56 5.74378C18.9148 6.12784 18.2086 6.39842 17.472 6.54378C16.9796 6.00984 16.324 5.65442 15.6078 5.53327C14.8917 5.41211 14.1556 5.53207 13.515 5.87434C12.8744 6.2166 12.3655 6.76181 12.0682 7.42445C11.7708 8.0871 11.7018 8.8297 11.872 9.53578C10.5675 9.46981 9.29155 9.13015 8.12692 8.53887C6.96229 7.9476 5.93508 7.11794 5.112 6.10378C4.82331 6.60792 4.67162 7.17884 4.672 7.75978C4.67098 8.29929 4.80337 8.83068 5.0574 9.30664C5.31143 9.78259 5.67921 10.1884 6.128 10.4878C5.60638 10.4736 5.09591 10.3336 4.64 10.0798V10.1198C4.64391 10.8757 4.9088 11.6071 5.38985 12.1902C5.87091 12.7733 6.5386 13.1723 7.28 13.3198C6.9946 13.4066 6.6983 13.4524 6.4 13.4558C6.19351 13.4534 5.98754 13.4346 5.784 13.3998C5.99513 14.05 6.4037 14.6183 6.95286 15.0255C7.50202 15.4327 8.16446 15.6586 8.848 15.6718C7.69376 16.58 6.26871 17.0757 4.8 17.0798C4.53259 17.0807 4.26539 17.0646 4 17.0318C5.49954 18 7.24705 18.514 9.032 18.5118C10.2638 18.5246 11.4857 18.2918 12.6265 17.827C13.7673 17.3623 14.804 16.6749 15.6762 15.805C16.5483 14.9351 17.2384 13.9001 17.706 12.7605C18.1737 11.6209 18.4096 10.3996 18.4 9.16778V8.74378C19.0278 8.27563 19.5692 7.70173 20 7.04779Z" fill="#06B6D4"/>
          </svg>
        </Box>
        <Box sx={{ width: 32, height: 32, borderRadius: "8px", bgcolor: "var(--bg-subtle)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path fillRule="evenodd" clipRule="evenodd" d="M9.99984 1.6665C5.39734 1.6665 1.6665 5.39734 1.6665 9.99984C1.6665 11.5748 2.104 13.0498 2.86484 14.3065L2.1215 16.8332C2.07882 16.9782 2.07602 17.1321 2.11337 17.2787C2.15073 17.4252 2.22688 17.5589 2.3338 17.6659C2.44073 17.7728 2.57449 17.8489 2.72102 17.8863C2.86755 17.9237 3.02144 17.9209 3.1665 17.8782L5.69317 17.1348C6.99207 17.9207 8.48169 18.3352 9.99984 18.3332C14.6023 18.3332 18.3332 14.6023 18.3332 9.99984C18.3332 5.39734 14.6023 1.6665 9.99984 1.6665ZM8.11484 11.8857C9.80067 13.5707 11.4098 13.7932 11.9782 13.814C12.8423 13.8457 13.684 13.1857 14.0115 12.4198C14.0528 12.3246 14.0679 12.2199 14.055 12.1169C14.0421 12.0138 14.0017 11.9161 13.9382 11.834C13.4815 11.2507 12.864 10.8315 12.2607 10.4148C12.1347 10.3277 11.9799 10.2928 11.8287 10.3173C11.6776 10.3419 11.5418 10.424 11.4498 10.5465L10.9498 11.309C10.9236 11.35 10.8826 11.3794 10.8353 11.3912C10.7881 11.4029 10.7381 11.3962 10.6957 11.3723C10.3565 11.1782 9.86234 10.8482 9.50734 10.4932C9.15234 10.1382 8.84234 9.6665 8.66817 9.349C8.64658 9.30867 8.64033 9.26187 8.6506 9.21728C8.66087 9.17269 8.68694 9.13334 8.724 9.1065L9.494 8.53484C9.60389 8.43929 9.67481 8.30667 9.69325 8.16222C9.71169 8.01778 9.67636 7.87159 9.594 7.7515C9.22067 7.20484 8.78567 6.50984 8.15484 6.049C8.07343 5.99001 7.97806 5.95322 7.87811 5.94226C7.77817 5.9313 7.6771 5.94655 7.58484 5.9865C6.81817 6.31484 6.15484 7.1565 6.1865 8.02234C6.20734 8.59067 6.42984 10.1998 8.11484 11.8857Z" fill="#21C45D"/>
          </svg>
        </Box>
        <Box sx={{ width: 32, height: 32, borderRadius: "8px", bgcolor: "var(--bg-subtle)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="0.5" y="0.5" width="23" height="23" rx="3.5" stroke="#D1D5DB"/>
            <path d="M20 12.02C20 7.60402 16.416 4.02002 12 4.02002C7.584 4.02002 4 7.60402 4 12.02C4 15.892 6.752 19.116 10.4 19.86V14.42H8.8V12.02H10.4V10.02C10.4 8.47602 11.656 7.22002 13.2 7.22002H15.2V9.62002H13.6C13.16 9.62002 12.8 9.98002 12.8 10.42V12.02H15.2V14.42H12.8V19.98C16.84 19.58 20 16.172 20 12.02Z" fill="#0F60FF"/>
          </svg>
        </Box>
      </Box>

      {/* Activity */}
      <Typography sx={{ fontSize: "13px", color: "var(--text-secondary)", fontWeight: 500 }}>Activity</Typography>
      <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
        <Typography sx={{ fontSize: "13px", color: "var(--text-primary)" }}>Registration: 15.01.2025</Typography>
        <Typography sx={{ fontSize: "13px", color: "var(--text-primary)" }}>Last purchase: 10.01.2025</Typography>
      </Box>

      {/* Order Overview */}
      <Typography sx={{ fontSize: "13px", color: "var(--text-secondary)", fontWeight: 500 }}>Order overview</Typography>
      <Box sx={{ display: "flex", gap: 1 }}>
        <Box sx={{ flex: 1, border: "1px solid #E5E7EB", borderRadius: "8px", p: 1.5, textAlign: "center" }}>
          <Typography sx={{ fontSize: "18px", fontWeight: 700, color: "var(--text-primary)" }}>{orders * 10}</Typography>
          <Typography sx={{ fontSize: "12px", color: "var(--text-secondary)" }}>Total order</Typography>
        </Box>
        <Box sx={{ flex: 1, border: "1px solid #E5E7EB", borderRadius: "8px", p: 1.5, textAlign: "center" }}>
          <Typography sx={{ fontSize: "18px", fontWeight: 700, color: "var(--text-primary)" }}>{orders * 9}</Typography>
          <Typography sx={{ fontSize: "12px", color: "#21C45D" }}>Completed</Typography>
        </Box>
        <Box sx={{ flex: 1, border: "1px solid #E5E7EB", borderRadius: "8px", p: 1.5, textAlign: "center" }}>
          <Typography sx={{ fontSize: "18px", fontWeight: 700, color: "var(--text-primary)" }}>{orders}</Typography>
          <Typography sx={{ fontSize: "12px", color: "#EF4343" }}>Canceled</Typography>
        </Box>
      </Box>

    </Box>
  );
}