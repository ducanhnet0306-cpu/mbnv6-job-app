const popularSearchs = [
  {
    name: 'Việc làm tại Hà Nội',
    url: 'https://vieclam.net/tim-viec-lam-tai-ha-noi'
  },
  {
    name: 'Việc làm TP.HCM',
    url: 'https://vieclam.net/tim-viec-lam-tai-ho-chi-minh'
  },
  {
    name: 'Nhân viên kinh doanh',
    url: 'https://vieclam.net/tim-viec-lam-kinh-doanh'
  },
  {
    name: 'Việc làm Quận 7',
    url: 'https://vieclam.net/tim-viec-lam-tai-quan-7-ho-chi-minh'
  },
  {
    name: 'Nhân viên bán hàng',
    url: 'https://vieclam.net/tim-viec-lam-ban-hang'
  },
  {
    name: 'Việc làm Củ Chi',
    url: 'https://vieclam.net/tim-viec-lam-tai-huyen-cu-chi-ho-chi-minh'
  },
  {
    name: 'Tài xế lái xe',
    url: 'https://vieclam.net/tim-viec-lam-lai-xe-phu-xe'
  },
  {
    name: 'Nhân viên bảo vệ',
    url: 'https://vieclam.net/tim-viec-lam-an-ninh-bao-ve'
  },
  {
    name: 'Việc làm Quận 9',
    url: 'https://vieclam.net/tim-viec-lam-tai-quan-9-ho-chi-minh'
  },
  {
    name: 'Việc làm Thủ Đức',
    url: 'https://vieclam.net/tim-viec-lam-tai-quan-thu-duc-ho-chi-minh'
  },
  { name: 'Kế toán', url: 'https://vieclam.net/tim-viec-lam-ke-toan-thu-ngan' },
  {
    name: 'Lái xe TP.HCM',
    url: 'https://vieclam.net/tim-viec-lam-lai-xe-phu-xe-tai-ho-chi-minh'
  },
  {
    name: 'Marketing',
    url: 'https://vieclam.net/tim-viec-lam-marketing-pr-quang-cao'
  },
  {
    name: 'Nhân viên phục vụ',
    url: 'https://vieclam.net/tim-viec-lam-nhan-vien-phuc-vu'
  },
  {
    name: 'Lái xe tại Hà Nội',
    url: 'https://vieclam.net/tim-viec-lam-lai-xe-phu-xe-tai-ha-noi'
  },
  { name: 'Công nhân', url: 'https://vieclam.net/tim-viec-lam-cong-nhan' },
  {
    name: 'Lao động phổ thông',
    url: 'https://vieclam.net/tim-viec-lam-lao-dong-pho-thong-khac'
  },
  {
    name: 'Việc làm Quận 12',
    url: 'https://vieclam.net/tim-viec-lam-tai-quan-12-ho-chi-minh'
  },
  {
    name: 'Việc làm Gò Vấp',
    url: 'https://vieclam.net/tim-viec-lam-tai-quan-go-vap-ho-chi-minh'
  },
  {
    name: 'Việc làm bán thời gian',
    url: 'https://vieclam.net/tim-viec-lam-viec-lam-ban-thoi-gian'
  },
  {
    name: 'Giúp việc nhà',
    url: 'https://vieclam.net/tim-viec-lam-nguoi-giup-viec-tap-vu'
  },
  {
    name: 'Việc làm Hóc Môn',
    url: 'https://vieclam.net/tim-viec-lam-tai-huyen-hoc-mon-ho-chi-minh'
  },
  {
    name: 'Hành chính nhân sự',
    url: 'https://vieclam.net/tim-viec-lam-nhan-vien-van-phong-hanh-chinh-nhan-su'
  },
  {
    name: 'Việc làm phổ thông tại Hà Nội',
    url: 'https://vieclam.net/tim-viec-lam-lao-dong-pho-thong-khac-tai-ha-noi'
  },
  {
    name: 'Việc làm Quận 2',
    url: 'https://vieclam.net/tim-viec-lam-tai-quan-2-ho-chi-minh'
  },
  { name: 'IT phần mềm', url: 'https://vieclam.net/tim-viec-lam-it-phan-mem' },
  {
    name: 'Việc làm Bình Tân',
    url: 'https://vieclam.net/tim-viec-lam-tai-quan-binh-tan-ho-chi-minh'
  },
  {
    name: 'Việc làm part time TP.HCM',
    url: 'https://vieclam.net/tim-viec-lam-viec-lam-ban-thoi-gian-tai-ho-chi-minh'
  },
  {
    name: 'Giúp việc tại Hà Nội',
    url: 'https://vieclam.net/tim-viec-lam-nguoi-giup-viec-tap-vu-tai-ha-noi'
  },
  { name: 'Đầu bếp', url: 'https://vieclam.net/tim-viec-lam-bep-pha-che' },
  {
    name: 'Việc làm Quận 8',
    url: 'https://vieclam.net/tim-viec-lam-tai-quan-8-ho-chi-minh'
  },
  {
    name: 'Việc làm Bình Thạnh',
    url: 'https://vieclam.net/tim-viec-lam-tai-quan-binh-thanh-ho-chi-minh'
  },
  {
    name: 'Việc làm Tân Phú',
    url: 'https://vieclam.net/tim-viec-lam-tai-quan-tan-phu-ho-chi-minh'
  },
  {
    name: 'Giúp việc tại TP.HCM',
    url: 'https://vieclam.net/tim-viec-lam-nguoi-giup-viec-tap-vu-tai-ho-chi-minh'
  },
  {
    name: 'Kế toán TP.HCM',
    url: 'https://vieclam.net/tim-viec-lam-ke-toan-thu-ngan-tai-ho-chi-minh'
  },
  {
    name: 'Nhân viên giao hàng',
    url: 'https://vieclam.net/tim-viec-lam-giao-cho-hang'
  },
  {
    name: 'Nhân viên kho',
    url: 'https://vieclam.net/tim-viec-lam-nhan-vien-kho'
  },
  {
    name: 'Chăm sóc khách hàng',
    url: 'https://vieclam.net/tim-viec-lam-tu-van-cham-soc-khach-hang'
  },
  {
    name: 'Việc làm ngành may',
    url: 'https://vieclam.net/tim-viec-lam-may-mac-giay-da'
  },
  {
    name: 'Giáo viên',
    url: 'https://vieclam.net/tim-viec-lam-giao-vien-gia-su'
  },
  {
    name: 'Tài xế Bình Tân',
    url: 'https://vieclam.net/tim-viec-lam-lai-xe-phu-xe-tai-quan-binh-tan-ho-chi-minh'
  },
  {
    name: 'Kế toán tại Hà Nội',
    url: 'https://vieclam.net/tim-viec-lam-ke-toan-thu-ngan-tai-ha-noi'
  },
  {
    name: 'Việc làm Bình Chánh',
    url: 'https://vieclam.net/tim-viec-lam-tai-huyen-binh-chanh-ho-chi-minh'
  },
  {
    name: 'Việc làm Quận 6',
    url: 'https://vieclam.net/tim-viec-lam-tai-quan-6-ho-chi-minh'
  },
  {
    name: 'Nhân viên thu ngân',
    url: 'https://vieclam.net/tim-viec-lam-thu-ngan'
  },
  {
    name: 'Tài xế quận 7',
    url: 'https://vieclam.net/tim-viec-lam-lai-xe-phu-xe-tai-quan-7-ho-chi-minh'
  },
  {
    name: 'Thợ may quận 9',
    url: 'https://vieclam.net/tim-viec-lam-may-mac-giay-da-tai-quan-9-ho-chi-minh'
  },
  {
    name: 'Nhân viên khách sạn',
    url: 'https://vieclam.net/tim-viec-lam-nhan-vien-nha-hang-khach-san-quan'
  },
  { name: 'Logistics', url: 'https://vieclam.net/tim-viec-lam-logistics' },
  {
    name: 'Nhân viên xuất nhập khẩu',
    url: 'https://vieclam.net/tim-viec-lam-xuat-nhap-khau'
  },
  {
    name: 'Nhân viên massage',
    url: 'https://vieclam.net/tim-viec-lam-massage-tham-my'
  },
  {
    name: 'Việc làm part time Hà Nội',
    url: 'https://vieclam.net/tim-viec-lam-viec-lam-ban-thoi-gian-tai-ha-noi'
  },
  {
    name: 'Nhân viên bán hàng Hà Nội',
    url: 'https://vieclam.net/tim-viec-lam-ban-hang-tai-ha-noi'
  },
  {
    name: 'Tài xế quận 6',
    url: 'https://vieclam.net/tim-viec-lam-lai-xe-phu-xe-tai-quan-6-ho-chi-minh'
  },
  {
    name: 'Giao hàng tại Hà Nội',
    url: 'https://vieclam.net/tim-viec-lam-giao-cho-hang-tai-ha-noi'
  },
  {
    name: 'Việc làm Hà Đông',
    url: 'https://vieclam.net/tim-viec-lam-tai-quan-ha-dong-ha-noi'
  },
  {
    name: 'Việc làm Quận 5',
    url: 'https://vieclam.net/tim-viec-lam-tai-quan-5-ho-chi-minh'
  },
  {
    name: 'Giao hàng TP.HCM',
    url: 'https://vieclam.net/tim-viec-lam-giao-cho-hang-tai-ho-chi-minh'
  },
  {
    name: 'Việc làm part time quận 7',
    url: 'https://vieclam.net/tim-viec-lam-viec-lam-ban-thoi-gian-tai-quan-7-ho-chi-minh'
  },
  {
    name: 'Lao động phổ thông tại TP.HCM',
    url: 'https://vieclam.net/tim-viec-lam-lao-dong-pho-thong-khac-tai-ho-chi-minh'
  },
  { name: 'Thợ mộc', url: 'https://vieclam.net/tim-viec-lam-tho-moc' },
  {
    name: 'Việc làm Quận 1',
    url: 'https://vieclam.net/tim-viec-lam-tai-quan-1-ho-chi-minh'
  },
  {
    name: 'Việc làm Quận 4',
    url: 'https://vieclam.net/tim-viec-lam-tai-quan-4-ho-chi-minh'
  },
  {
    name: 'Việc làm Tân Bình',
    url: 'https://vieclam.net/tim-viec-lam-tai-quan-tan-binh-ho-chi-minh'
  },
  {
    name: 'Tài xế Hóc Môn',
    url: 'https://vieclam.net/tim-viec-lam-lai-xe-phu-xe-tai-huyen-hoc-mon-ho-chi-minh'
  },
  {
    name: 'Lái xe quận 9',
    url: 'https://vieclam.net/tim-viec-lam-lai-xe-phu-xe-tai-quan-9-ho-chi-minh'
  },
  { name: 'Y dược', url: 'https://vieclam.net/tim-viec-lam-y-duoc' },
  {
    name: 'Lái xe quận 2',
    url: 'https://vieclam.net/tim-viec-lam-lai-xe-phu-xe-tai-quan-2-ho-chi-minh'
  },
  {
    name: 'Giao hàng quận Tân Phú',
    url: 'https://vieclam.net/tim-viec-lam-giao-cho-hang-tai-quan-tan-phu-ho-chi-minh'
  },
  {
    name: 'Việc làm phổ thông tại Cầu Giấy',
    url: 'https://vieclam.net/tim-viec-lam-lao-dong-pho-thong-khac-tai-quan-cau-giay-ha-noi'
  },
  {
    name: 'Việc làm Long Biên',
    url: 'https://vieclam.net/tim-viec-lam-tai-quan-long-bien-ha-noi'
  },
  {
    name: 'Việc làm Nhà Bè',
    url: 'https://vieclam.net/tim-viec-lam-tai-huyen-nha-be-ho-chi-minh'
  },
  {
    name: 'Thợ may quận 10',
    url: 'https://vieclam.net/tim-viec-lam-may-mac-giay-da-tai-quan-10-ho-chi-minh'
  },
  {
    name: 'Giao hàng tại quận 6 TP.HCM',
    url: 'https://vieclam.net/tim-viec-lam-giao-cho-hang-tai-quan-6-ho-chi-minh'
  },
  { name: 'Lễ tân', url: 'https://vieclam.net/tim-viec-lam-le-tan' },
  {
    name: 'Nhân viên kho TP.HCM',
    url: 'https://vieclam.net/tim-viec-lam-nhan-vien-kho-tai-ho-chi-minh'
  },
  { name: 'Pha chế', url: 'https://vieclam.net/tim-viec-lam-pha-che' },
  {
    name: 'Thẩm mỹ viện',
    url: 'https://vieclam.net/tim-viec-lam-nhan-vien-tham-my'
  },
  {
    name: 'Nhân viên bán hàng TP.HCM',
    url: 'https://vieclam.net/tim-viec-lam-ban-hang-tai-ho-chi-minh'
  },
  {
    name: 'Bảo vệ tại Hà Nội',
    url: 'https://vieclam.net/tim-viec-lam-an-ninh-bao-ve-tai-ha-noi'
  },
  {
    name: 'Bảo vệ TP.HCM',
    url: 'https://vieclam.net/tim-viec-lam-an-ninh-bao-ve-tai-ho-chi-minh'
  },
  {
    name: 'Thợ may tại Hà Nội',
    url: 'https://vieclam.net/tim-viec-lam-may-mac-giay-da-tai-ha-noi'
  },
  {
    name: 'Thợ may quận 5',
    url: 'https://vieclam.net/tim-viec-lam-may-mac-giay-da-tai-quan-5-ho-chi-minh'
  },
  {
    name: 'Việc làm part time Bình Thạnh',
    url: 'https://vieclam.net/tim-viec-lam-viec-lam-ban-thoi-gian-tai-quan-binh-thanh-ho-chi-minh'
  },
  {
    name: 'Việc làm part time Gò Vấp, TP.HCM',
    url: 'https://vieclam.net/tim-viec-lam-viec-lam-ban-thoi-gian-tai-quan-go-vap-ho-chi-minh'
  },
  {
    name: 'Thu ngân tại TP.HCM',
    url: 'https://vieclam.net/tim-viec-lam-thu-ngan-tai-ho-chi-minh'
  },
  {
    name: 'Việc làm Quận 10',
    url: 'https://vieclam.net/tim-viec-lam-tai-quan-10-ho-chi-minh'
  },
  {
    name: 'Nhân viên khách sạn TP.HCM',
    url: 'https://vieclam.net/tim-viec-lam-nhan-vien-nha-hang-khach-san-quan-tai-ho-chi-minh'
  },
  {
    name: 'Marketing Hà Nội',
    url: 'https://vieclam.net/tim-viec-lam-marketing-pr-quang-cao-tai-ha-noi'
  },
  { name: 'Thư ký', url: 'https://vieclam.net/tim-viec-lam-thu-ky' },
  {
    name: 'Tài xế Bình Chánh',
    url: 'https://vieclam.net/tim-viec-lam-lai-xe-phu-xe-tai-huyen-binh-chanh-ho-chi-minh'
  },
  {
    name: 'Tài xế quận 11',
    url: 'https://vieclam.net/tim-viec-lam-lai-xe-phu-xe-tai-quan-11-ho-chi-minh'
  },
  {
    name: 'Tài xế Tân Bình',
    url: 'https://vieclam.net/tim-viec-lam-lai-xe-phu-xe-tai-quan-tan-binh-ho-chi-minh'
  },
  {
    name: 'Tài xế quận Tân Phú',
    url: 'https://vieclam.net/tim-viec-lam-lai-xe-phu-xe-tai-quan-tan-phu-ho-chi-minh'
  },
  {
    name: 'Hành chính nhân sự tại Hà Nội',
    url: 'https://vieclam.net/tim-viec-lam-nhan-vien-van-phong-hanh-chinh-nhan-su-tai-ha-noi'
  },
  { name: 'Kỹ sư xây dựng tại Hà Nội', url: '' },
  {
    name: 'Việc làm Đông Anh',
    url: 'https://vieclam.net/tim-viec-lam-tai-huyen-dong-anh-ha-noi'
  },
  {
    name: 'Việc làm Quận 3',
    url: 'https://vieclam.net/tim-viec-lam-tai-quan-3-ho-chi-minh'
  },
  {
    name: 'Bảo vệ quận 7',
    url: 'https://vieclam.net/tim-viec-lam-an-ninh-bao-ve-tai-quan-7-ho-chi-minh'
  },
  {
    name: 'Nhân viên kinh doanh TP.HCM',
    url: 'https://vieclam.net/tim-viec-lam-kinh-doanh-tai-ho-chi-minh'
  },
  {
    name: 'Việc làm part time Thủ Đức quận 9',
    url: 'https://vieclam.net/tim-viec-lam-viec-lam-ban-thoi-gian-tai-quan-9-ho-chi-minh'
  },
  {
    name: 'Việc làm part time Tân Phú',
    url: 'https://vieclam.net/tim-viec-lam-viec-lam-ban-thoi-gian-tai-quan-tan-phu-ho-chi-minh'
  },
  {
    name: 'Hành chính nhân sự TP.HCM',
    url: 'https://vieclam.net/tim-viec-lam-nhan-vien-van-phong-hanh-chinh-nhan-su-tai-ho-chi-minh'
  },
  {
    name: 'Đầu bếp TP.HCM',
    url: 'https://vieclam.net/tim-viec-lam-bep-pha-che-tai-ho-chi-minh'
  },
  {
    name: 'Marketing TP.HCM',
    url: 'https://vieclam.net/tim-viec-lam-marketing-pr-quang-cao-tai-ho-chi-minh'
  },
  {
    name: 'Quản lý',
    url: 'https://vieclam.net/tim-viec-lam-giam-doc-quan-ly-truong-phong'
  },
  { name: 'PG', url: 'https://vieclam.net/tim-viec-lam-pg' },
  { name: 'QA/QC', url: 'https://vieclam.net/tim-viec-lam-qa-qc' },
  {
    name: 'Công nhân quận 12',
    url: 'https://vieclam.net/tim-viec-lam-cong-nhan-tai-quan-12-ho-chi-minh'
  },
  {
    name: 'Tài xế lái xe ở Củ Chi',
    url: 'https://vieclam.net/tim-viec-lam-lai-xe-phu-xe-tai-huyen-cu-chi-ho-chi-minh'
  },
  {
    name: 'Tài xế quận 10',
    url: 'https://vieclam.net/tim-viec-lam-lai-xe-phu-xe-tai-quan-10-ho-chi-minh'
  },
  {
    name: 'Tài xế quận 3',
    url: 'https://vieclam.net/tim-viec-lam-lai-xe-phu-xe-tai-quan-3-ho-chi-minh'
  },
  {
    name: 'Kế toán tại Hà Đông',
    url: 'https://vieclam.net/tim-viec-lam-ke-toan-thu-ngan-tai-quan-ha-dong-ha-noi'
  },
  {
    name: 'Thợ may tại Thanh Xuân',
    url: 'https://vieclam.net/tim-viec-lam-may-mac-giay-da-tai-quan-thanh-xuan-ha-noi'
  },
  {
    name: 'Thợ may quận Bình Tân',
    url: 'https://vieclam.net/tim-viec-lam-may-mac-giay-da-tai-quan-binh-tan-ho-chi-minh'
  },
  {
    name: 'Thợ may TP.HCM',
    url: 'https://vieclam.net/tim-viec-lam-may-mac-giay-da-tai-ho-chi-minh'
  },
  {
    name: 'Thợ điện nước',
    url: 'https://vieclam.net/tim-viec-lam-tho-moc-dien-xay-dung-co-khi'
  },
  {
    name: 'Việc làm Mê Linh',
    url: 'https://vieclam.net/tim-viec-lam-tai-huyen-me-linh-ha-noi'
  },
  {
    name: 'Việc làm Sóc Sơn',
    url: 'https://vieclam.net/tim-viec-lam-tai-huyen-soc-son-ha-noi'
  },
  {
    name: 'Việc làm Thạch Thất',
    url: 'https://vieclam.net/tim-viec-lam-tai-huyen-thach-that-ha-noi'
  },
  {
    name: 'Việc làm tại Quận 11',
    url: 'https://vieclam.net/tim-viec-lam-tai-quan-11-ho-chi-minh'
  },
  {
    name: 'Thợ may quận 8',
    url: 'https://vieclam.net/tim-viec-lam-may-mac-giay-da-tai-quan-8-ho-chi-minh'
  },
  {
    name: 'Chăm sóc khách hàng Hà Nội',
    url: 'https://vieclam.net/tim-viec-lam-tu-van-cham-soc-khach-hang-tai-ha-noi'
  },
  {
    name: 'Việc làm bán thời gian tại Thủ Đức',
    url: 'https://vieclam.net/tim-viec-lam-viec-lam-ban-thoi-gian-tai-quan-thu-duc-ho-chi-minh'
  },
  {
    name: 'Lễ tân TP.HCM',
    url: 'https://vieclam.net/tim-viec-lam-le-tan-tai-ho-chi-minh'
  },
  {
    name: 'Telesales TP.HCM',
    url: 'https://vieclam.net/tim-viec-lam-telesale-tai-ho-chi-minh'
  },
  { name: 'Thiết kế', url: 'https://vieclam.net/tim-viec-lam-thiet-ke' },
  {
    name: 'Thợ mộc tại Thủ Đức',
    url: 'https://vieclam.net/tim-viec-lam-tho-moc-tai-quan-thu-duc-ho-chi-minh'
  },
  {
    name: 'Thợ mộc TP.HCM',
    url: 'https://vieclam.net/tim-viec-lam-tho-moc-tai-ho-chi-minh'
  },
  {
    name: 'Nhân viên massage quận 1',
    url: 'https://vieclam.net/tim-viec-lam-massage-tham-my-tai-quan-1-ho-chi-minh'
  },
  {
    name: 'Nhân viên massage tại TP.HCM',
    url: 'https://vieclam.net/tim-viec-lam-massage-tham-my-tai-ho-chi-minh'
  },
  {
    name: 'Y dược TP.HCM',
    url: 'https://vieclam.net/tim-viec-lam-y-duoc-tai-ho-chi-minh'
  },
  {
    name: 'Nhân viên bán hàng quận 1',
    url: 'https://vieclam.net/tim-viec-lam-ban-hang-tai-quan-1-ho-chi-minh'
  },
  {
    name: 'Công nhân tại Hà Nội',
    url: 'https://vieclam.net/tim-viec-lam-cong-nhan-tai-ha-noi'
  },
  {
    name: 'Công nhân tại TP.HCM',
    url: 'https://vieclam.net/tim-viec-lam-cong-nhan-tai-ho-chi-minh'
  },
  {
    name: 'Lái xe ở Hà Đông',
    url: 'https://vieclam.net/tim-viec-lam-lai-xe-phu-xe-tai-quan-ha-dong-ha-noi'
  },
  {
    name: 'Lái xe quận 5',
    url: 'https://vieclam.net/tim-viec-lam-lai-xe-phu-xe-tai-quan-5-ho-chi-minh'
  },
  {
    name: 'Lái xe quận Bình Thạnh',
    url: 'https://vieclam.net/tim-viec-lam-lai-xe-phu-xe-tai-quan-binh-thanh-ho-chi-minh'
  },
  {
    name: 'Lái xe tại quận Thủ Đức',
    url: 'https://vieclam.net/tim-viec-lam-lai-xe-phu-xe-tai-quan-thu-duc-ho-chi-minh'
  },
  {
    name: 'Kế toán Củ Chi',
    url: 'https://vieclam.net/tim-viec-lam-ke-toan-thu-ngan-tai-huyen-cu-chi-ho-chi-minh'
  },
  {
    name: 'Nhân viên kinh doanh tại Hà Nội',
    url: 'https://vieclam.net/tim-viec-lam-kinh-doanh-tai-ha-noi'
  },
  {
    name: 'Thợ may quận Hai Bà Trưng',
    url: 'https://vieclam.net/tim-viec-lam-may-mac-giay-da-tai-quan-hai-ba-trung-ha-noi'
  },
  {
    name: 'Thợ may quận 3',
    url: 'https://vieclam.net/tim-viec-lam-may-mac-giay-da-tai-quan-3-ho-chi-minh'
  },
  {
    name: 'Thợ may quận 6',
    url: 'https://vieclam.net/tim-viec-lam-may-mac-giay-da-tai-quan-6-ho-chi-minh'
  },
  {
    name: 'Thợ may quận Bình Thạnh',
    url: 'https://vieclam.net/tim-viec-lam-may-mac-giay-da-tai-quan-binh-thanh-ho-chi-minh'
  },
  {
    name: 'Thợ may quận Gò Vấp',
    url: 'https://vieclam.net/tim-viec-lam-may-mac-giay-da-tai-quan-go-vap-ho-chi-minh'
  },
  {
    name: 'Giao hàng ở quận Bình Tân',
    url: 'https://vieclam.net/tim-viec-lam-giao-cho-hang-tai-quan-binh-tan-ho-chi-minh'
  },
  {
    name: 'Việc làm part time tại Hà Đông',
    url: 'https://vieclam.net/tim-viec-lam-viec-lam-ban-thoi-gian-tai-quan-ha-dong-ha-noi'
  },
  {
    name: 'Việc làm part time quận 12',
    url: 'https://vieclam.net/tim-viec-lam-viec-lam-ban-thoi-gian-tai-quan-12-ho-chi-minh'
  },
  {
    name: 'Thợ điện nước tại TP.HCM',
    url: 'https://vieclam.net/tim-viec-lam-tho-moc-dien-xay-dung-co-khi-tai-ho-chi-minh'
  },
  {
    name: 'Công nghệ thông tin',
    url: 'https://vieclam.net/tim-viec-lam-cong-nghe-thong-tin'
  },
  {
    name: 'Việc làm Thường Tín',
    url: 'https://vieclam.net/tim-viec-lam-tai-huyen-thuong-tin-ha-noi'
  },
  {
    name: 'Việc làm tại Cầu Giấy Hà Nội',
    url: 'https://vieclam.net/tim-viec-lam-tai-quan-cau-giay-ha-noi'
  },
  {
    name: 'Tài xế quận 12',
    url: 'https://vieclam.net/tim-viec-lam-lai-xe-phu-xe-tai-quan-12-ho-chi-minh'
  },
  {
    name: 'Kế toán Thủ Đức',
    url: 'https://vieclam.net/tim-viec-lam-ke-toan-thu-ngan-tai-quan-thu-duc-ho-chi-minh'
  },
  {
    name: 'Bảo vệ Hóc Môn',
    url: 'https://vieclam.net/tim-viec-lam-an-ninh-bao-ve-tai-huyen-hoc-mon-ho-chi-minh'
  },
  {
    name: 'Thợ may huyện Hóc Môn ',
    url: 'https://vieclam.net/tim-viec-lam-may-mac-giay-da-tai-huyen-hoc-mon-ho-chi-minh'
  },
  {
    name: 'Chăm sóc khách hàng TP.HCM',
    url: 'https://vieclam.net/tim-viec-lam-tu-van-cham-soc-khach-hang-tai-ho-chi-minh'
  },
  {
    name: 'Giao hàng tại quận 5 TP.HCM',
    url: 'https://vieclam.net/tim-viec-lam-giao-cho-hang-tai-quan-5-ho-chi-minh'
  },
  { name: 'Thợ nail', url: 'https://vieclam.net/tim-viec-lam-tho-lam-nails ' },
  {
    name: 'Giáo viên TP.HCM',
    url: 'https://vieclam.net/tim-viec-lam-giao-vien-gia-su-tai-ho-chi-minh'
  },
  {
    name: 'Việc làm phổ thông tại quận 9',
    url: 'https://vieclam.net/tim-viec-lam-lao-dong-pho-thong-khac-tai-quan-9-ho-chi-minh'
  },
  {
    name: 'Logistics Hà Nội',
    url: 'https://vieclam.net/tim-viec-lam-logistics-tai-ha-noi'
  },
  { name: 'Telesale', url: 'https://vieclam.net/tim-viec-lam-telesale' },
  {
    name: 'Xuất nhập khẩu tại Hà Nội',
    url: 'https://vieclam.net/tim-viec-lam-xuat-nhap-khau-tai-ha-noi'
  },
  {
    name: 'Xuất nhập khẩu TP.HCM',
    url: 'https://vieclam.net/tim-viec-lam-xuat-nhap-khau-tai-ho-chi-minh'
  },
  {
    name: 'Nhân viên massage tại Hà Nội',
    url: 'https://vieclam.net/tim-viec-lam-massage-tham-my-tai-ha-noi'
  },
  {
    name: 'IT tại Hà Nội',
    url: 'https://vieclam.net/tim-viec-lam-it-phan-mem-tai-ha-noi'
  },
  {
    name: 'Kế toán ở Hóc Môn',
    url: 'https://vieclam.net/tim-viec-lam-ke-toan-thu-ngan-tai-huyen-hoc-mon-ho-chi-minh'
  },
  {
    name: 'Kế toán quận 12',
    url: 'https://vieclam.net/tim-viec-lam-ke-toan-thu-ngan-tai-quan-12-ho-chi-minh'
  },
  {
    name: 'Kế toán quận 7',
    url: 'https://vieclam.net/tim-viec-lam-ke-toan-thu-ngan-tai-quan-7-ho-chi-minh'
  },
  {
    name: 'Thợ may quận 12',
    url: 'https://vieclam.net/tim-viec-lam-may-mac-giay-da-tai-quan-12-ho-chi-minh'
  },
  {
    name: 'Việc làm part time Tân Bình',
    url: 'https://vieclam.net/tim-viec-lam-viec-lam-ban-thoi-gian-tai-quan-tan-binh-ho-chi-minh'
  },
  {
    name: 'Nhân viên gội đầu massage',
    url: 'https://vieclam.net/tim-viec-lam-cat-toc-goi-dau-lam-mong'
  },
  {
    name: 'Giáo viên Hà Nội',
    url: 'https://vieclam.net/tim-viec-lam-giao-vien-gia-su-tai-ha-noi'
  },
  {
    name: 'Nhân viên kho tại Hà Nội',
    url: 'https://vieclam.net/tim-viec-lam-nhan-vien-kho-tai-ha-noi'
  },
  {
    name: 'Thợ mộc tại Hà Nội',
    url: 'https://vieclam.net/tim-viec-lam-tho-moc-tai-ha-noi'
  },
  {
    name: 'Thợ mộc quận 9',
    url: 'https://vieclam.net/tim-viec-lam-tho-moc-tai-quan-9-ho-chi-minh'
  },
  {
    name: 'Thẩm mỹ viện TP.HCM',
    url: 'https://vieclam.net/tim-viec-lam-nhan-vien-tham-my-tai-ho-chi-minh'
  },
  {
    name: 'Y dược Hà Nội',
    url: 'https://vieclam.net/tim-viec-lam-y-duoc-tai-ha-noi'
  },
  {
    name: 'Nhân viên khách sạn Hà Nội',
    url: 'https://vieclam.net/tim-viec-lam-nhan-vien-nha-hang-khach-san-quan-tai-ha-noi'
  }
];

function getRandomInt(min, max) {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min) + min);
}

export const getPopularSearchs = (limit = 5) => {
  const generateds = [];
  const max = popularSearchs.length;
  for (let index = 0; index < limit; index++) {
    let number = getRandomInt(0, max);
    while (generateds.includes(number)) {
      number = getRandomInt(0, max);
    }
    generateds.push(number);
  }
  return generateds.map(n => popularSearchs[n]);
};
