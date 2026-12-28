export type LessonBlock =
  | { kind: 'text'; text: string }
  | { kind: 'heading'; text: string }
  | { kind: 'tip'; text: string }
  | { kind: 'code'; sql: string; caption?: string };

export interface Lesson {
  slug: string;
  title: string;
  level: 'Cơ bản' | 'Trung cấp' | 'Nâng cao';
  summary: string;
  blocks: LessonBlock[];
}

export const LESSONS: Lesson[] = [
  {
    slug: 'select-co-ban',
    title: 'Bắt đầu với SELECT',
    level: 'Cơ bản',
    summary:
      'Đọc một bảng: chọn cột, đặt tên hiển thị, tính biểu thức và loại giá trị trùng.',
    blocks: [
      {
        kind: 'text',
        text: 'SQL là cách bạn đặt câu hỏi cho cơ sở dữ liệu. Trong mô hình CMS/IST, mỗi bảng là một danh sách: `CMS_CUSTOMER_EXT` là khách hàng, `IST_ACCOUNT` là tài khoản, `CMS_FEE_TRANSACTION` là giao dịch phí, `IST_CARD` là thẻ. Một dòng là một khách, một tài khoản, một giao dịch hoặc một thẻ. Một cột là một thuộc tính, ví dụ `LEDGER_BALANCE` là số dư sổ sách.',
      },
      {
        kind: 'text',
        text: 'Lệnh `SELECT` không sửa dữ liệu. Nó chỉ trả về một bảng kết quả. Câu lệnh luôn có hai phần: `SELECT` liệt kê những gì muốn xem, `FROM` chỉ bảng lấy dữ liệu.',
      },
      { kind: 'heading', text: 'Lấy mọi cột khi đang khám phá' },
      {
        kind: 'text',
        text: 'Dấu `*` nghĩa là mọi cột, theo đúng thứ tự trong bảng. Dùng khi bạn chưa nhớ tên cột và muốn nhìn toàn cảnh:',
      },
      {
        kind: 'code',
        sql: 'SELECT * FROM IST_BRANCH;',
        caption: 'Mọi cột của bảng chi nhánh',
      },
      {
        kind: 'text',
        text: 'Trong báo cáo thật không nên dùng `*`. Bảng có thể thêm cột sau này, câu lệnh của bạn sẽ đổi kết quả mà không ai sửa. Hãy gọi đúng tên cột cần dùng. Thứ tự bạn viết chính là thứ tự cột trong kết quả.',
      },
      {
        kind: 'code',
        sql: 'SELECT ENTITY_ID, LEDGER_BALANCE, CURRENCY_CODE\nFROM IST_ACCOUNT;',
        caption: 'Chỉ ba cột cần cho danh sách tài khoản',
      },
      { kind: 'heading', text: 'Đặt tên cột bằng AS' },
      {
        kind: 'text',
        text: '`AS` chỉ đổi tên hiển thị, không đổi tên cột trong bảng. Bí danh giúp người đọc kết quả hiểu “so_du” thay vì “LEDGER_BALANCE”. Từ khóa `AS` có thể bỏ, nhưng viết ra cho rõ.',
      },
      {
        kind: 'code',
        sql: 'SELECT ENTITY_ID AS so_tk,\n       LEDGER_BALANCE AS so_du\nFROM IST_ACCOUNT;',
      },
      { kind: 'heading', text: 'Tính ngay trong SELECT' },
      {
        kind: 'text',
        text: 'Cột trong `SELECT` không bắt buộc là một cột có sẵn. Bạn được phép tính. Số dư đang lưu theo đồng; chia `1000000` để ra triệu đồng. Kết quả là một cột mới, dữ liệu gốc không bị sửa.',
      },
      {
        kind: 'code',
        sql: 'SELECT ENTITY_ID,\n       LEDGER_BALANCE / 1000000 AS so_du_trieu\nFROM IST_ACCOUNT;',
      },
      { kind: 'heading', text: 'Loại giá trị trùng với DISTINCT' },
      {
        kind: 'text',
        text: '`SELECT CITY FROM MASTER_ADDRESS` lặp lại Ha Noi mỗi lần có một địa chỉ ở Hà Nội. `DISTINCT` gom các giá trị giống hệt nhau thành một dòng. Nó xét cả dòng kết quả: nếu bạn chọn hai cột, hai dòng chỉ bị gộp khi cả hai cột đều trùng.',
      },
      {
        kind: 'code',
        sql: 'SELECT DISTINCT CITY\nFROM MASTER_ADDRESS;',
        caption: 'Mỗi thành phố xuất hiện đúng một lần',
      },
      {
        kind: 'code',
        sql: 'SELECT DISTINCT CURRENCY_CODE\nFROM IST_ACCOUNT;',
        caption: 'Các mã tiền tệ đang có trên tài khoản',
      },
      {
        kind: 'tip',
        text: 'Kết thúc câu bằng `;`. `SELECT`, `FROM`, `AS` không phân biệt hoa thường, nhưng viết hoa từ khóa và thường tên cột sẽ dễ đọc hơn khi câu lệnh dài. Tên bảng CMS/IST trong khóa này viết hoa đúng như từ điển.',
      },
    ],
  },
  {
    slug: 'where',
    title: 'Lọc dữ liệu với WHERE',
    level: 'Cơ bản',
    summary:
      'Giữ lại đúng những dòng cần xem: so sánh, AND/OR, IN, BETWEEN, LIKE, NULL và ngày.',
    blocks: [
      {
        kind: 'text',
        text: '`WHERE` đứng sau `FROM` và quyết định dòng nào được giữ. Điều kiện đúng thì dòng còn lại, sai thì bị loại. Nó lọc từng dòng, trước khi sắp xếp hay gom nhóm.',
      },
      {
        kind: 'code',
        sql: 'SELECT ENTITY_ID, LEDGER_BALANCE\nFROM IST_ACCOUNT\nWHERE LEDGER_BALANCE > 100000000;',
        caption: 'Số dư lớn hơn 100 triệu',
      },
      {
        kind: 'text',
        text: "Số viết trần. Chuỗi nằm trong nháy đơn, không phải nháy kép. Ngày viết bằng `DATE 'YYYY-MM-DD'` hoặc `TO_DATE`. So sánh được bằng `=`, khác bằng `<>` (hoặc `!=`). Còn `>`, `<`, `>=`, `<=`.",
      },
      {
        kind: 'code',
        sql: "SELECT ENTITY_ID, CUSTOMER_STATUS\nFROM CMS_CUSTOMER_EXT\nWHERE CUSTOMER_STATUS <> 'A';",
        caption: 'Khách không còn trạng thái hoạt động',
      },
      { kind: 'heading', text: 'AND, OR và dấu ngoặc' },
      {
        kind: 'text',
        text: '`AND` đòi hỏi cả hai vế đúng. `OR` chỉ cần một vế đúng. `AND` được xét trước `OR`, giống như nhân trước cộng. Khi ý bạn là “một trong hai, nhưng phải là VND”, hãy khoanh nhóm bằng ngoặc.',
      },
      {
        kind: 'code',
        sql: 'SELECT ENTITY_ID, CURRENCY_CODE, LEDGER_BALANCE\nFROM IST_ACCOUNT\nWHERE CURRENCY_CODE = 704\n  AND (LEDGER_BALANCE > 100000000 OR AVAILABLE_BALANCE < LEDGER_BALANCE);',
        caption: 'Tài khoản VND, và (số dư lớn hoặc số dư khả dụng thấp hơn sổ sách)',
      },
      { kind: 'heading', text: 'IN, BETWEEN và LIKE' },
      {
        kind: 'text',
        text: '`IN` là cách viết gọn của nhiều phép `OR` bằng nhau. `BETWEEN a AND b` gồm cả hai đầu mút, tức là `>= a` và `<= b`. `LIKE` so khớp mẫu: `%` là một chuỗi bất kỳ kể cả rỗng, `_` là đúng một ký tự.',
      },
      {
        kind: 'code',
        sql: "SELECT CUSTOMER_NAME, ADDRESS_ID\nFROM CMS_CUSTOMER_EXT\nWHERE CUSTOMER_GROUP_CODE IN ('STU', 'BUS');",
      },
      {
        kind: 'code',
        sql: 'SELECT ENTITY_ID, LEDGER_BALANCE\nFROM IST_ACCOUNT\nWHERE LEDGER_BALANCE BETWEEN 10000000 AND 100000000;',
      },
      {
        kind: 'code',
        sql: "SELECT CUSTOMER_NAME\nFROM CMS_CUSTOMER_EXT\nWHERE CUSTOMER_NAME LIKE 'Nguyen%';",
        caption: 'Họ tên bắt đầu bằng Nguyen',
      },
      { kind: 'heading', text: 'NULL không phải là giá trị rỗng' },
      {
        kind: 'text',
        text: '`NULL` nghĩa là “không có thông tin”, không phải chuỗi rỗng và cũng không phải số 0. Phép `= NULL` không bao giờ đúng, vì không thể so một giá trị chưa biết với một giá trị chưa biết. Phải dùng `IS NULL` hoặc `IS NOT NULL`.',
      },
      {
        kind: 'code',
        sql: 'SELECT CUSTOMER_NAME, WORK_EMAIL_1\nFROM CMS_CUSTOMER_EXT\nWHERE WORK_EMAIL_1 IS NULL;',
        caption: 'Khách chưa khai email',
      },
      {
        kind: 'code',
        sql: 'SELECT CUSTOMER_NAME, WORK_EMAIL_1\nFROM CMS_CUSTOMER_EXT\nWHERE WORK_EMAIL_1 IS NOT NULL;',
      },
      { kind: 'heading', text: 'So sánh ngày' },
      {
        kind: 'text',
        text: "Cột ngày kiểu `DATE`. Viết mốc so sánh bằng `DATE 'YYYY-MM-DD'` hoặc `TO_DATE('YYYY-MM-DD', 'YYYY-MM-DD')`. `DATE '2022-01-01'` đứng sau mọi ngày của năm 2021.",
      },
      {
        kind: 'code',
        sql: "SELECT ENTITY_ID, OPEN_DATE\nFROM IST_CUSTOMER\nWHERE OPEN_DATE >= DATE '2022-01-01';",
        caption: 'Khách mở hồ sơ từ đầu năm 2022',
      },
      {
        kind: 'code',
        sql: "SELECT ENTITY_ID, OPEN_DATE\nFROM IST_CUSTOMER\nWHERE OPEN_DATE >= TO_DATE('2022-01-01', 'YYYY-MM-DD');",
        caption: 'Cùng điều kiện, viết bằng TO_DATE',
      },
      {
        kind: 'tip',
        text: '`WHERE` chỉ lọc khi đọc. Muốn sửa dữ liệu phải dùng `UPDATE` hoặc `DELETE`, và các bài tập ở đây không yêu cầu những lệnh đó.',
      },
    ],
  },
  {
    slug: 'order-limit',
    title: 'Sắp xếp và giới hạn kết quả',
    level: 'Cơ bản',
    summary:
      'ORDER BY quyết định thứ tự dòng. FETCH FIRST lấy top N. Không có ORDER BY thì “cao nhất” không có nghĩa.',
    blocks: [
      {
        kind: 'text',
        text: 'Nếu không có `ORDER BY`, cơ sở dữ liệu được phép trả dòng theo bất kỳ thứ tự nào. Lần này có thể đúng ý bạn, lần sau thì không. Mọi bài yêu cầu “cao nhất”, “giảm dần” hoặc chấm cả thứ tự dòng đều cần `ORDER BY`.',
      },
      {
        kind: 'text',
        text: 'Mặc định là tăng dần, `ASC`. Viết `DESC` để giảm dần. Có thể sắp theo một cột không xuất hiện trong `SELECT`, nhưng nên đưa cột đó ra kết quả để người đọc kiểm tra được.',
      },
      {
        kind: 'code',
        sql: 'SELECT ENTITY_ID, LEDGER_BALANCE\nFROM IST_ACCOUNT\nORDER BY LEDGER_BALANCE DESC;',
      },
      { kind: 'heading', text: 'Hòa thì xét cột tiếp theo' },
      {
        kind: 'text',
        text: 'Khi hai dòng bằng nhau ở cột đầu, cột thứ hai trong `ORDER BY` quyết định ai đứng trước. Dấu phẩy ngăn các tiêu chí. Ví dụ cùng nhóm người dùng thì xếp theo tên A → Z.',
      },
      {
        kind: 'code',
        sql: 'SELECT FULL_NAME, USER_GROUP\nFROM CMS_USER_\nORDER BY USER_GROUP ASC, FULL_NAME ASC;',
      },
      { kind: 'heading', text: 'FETCH FIRST là “lấy bao nhiêu dòng”, không phải “lấy dòng lớn nhất”' },
      {
        kind: 'text',
        text: '`FETCH FIRST 5 ROWS ONLY` chỉ cắt kết quả còn 5 dòng đầu sau khi đã sắp. Nếu quên `ORDER BY`, đó là 5 dòng ngẫu nhiên, không phải top 5. `ORDER BY` viết trước `FETCH FIRST`.',
      },
      {
        kind: 'code',
        sql: 'SELECT ENTITY_ID, LEDGER_BALANCE\nFROM IST_ACCOUNT\nORDER BY LEDGER_BALANCE DESC\nFETCH FIRST 5 ROWS ONLY;',
        caption: 'Năm tài khoản số dư cao nhất',
      },
      {
        kind: 'text',
        text: '`OFFSET` bỏ qua một số dòng đã sắp, rồi `FETCH NEXT` mới lấy. Trang 1 là `FETCH FIRST 5 ROWS ONLY`, trang 2 là `OFFSET 5 ROWS FETCH NEXT 5 ROWS ONLY`. Vẫn phải có `ORDER BY`, nếu không mỗi lần mở trang lại thấy một tập dòng khác.',
      },
      {
        kind: 'code',
        sql: 'SELECT ENTITY_ID, LEDGER_BALANCE\nFROM IST_ACCOUNT\nORDER BY LEDGER_BALANCE DESC\nOFFSET 5 ROWS FETCH NEXT 5 ROWS ONLY;',
        caption: 'Hạng 6 đến hạng 10',
      },
      {
        kind: 'tip',
        text: 'Thứ tự các mệnh đề: `SELECT` → `FROM` → `WHERE` → `ORDER BY` → `FETCH FIRST`. `WHERE` lọc trước, `ORDER BY` sắp những dòng còn lại, `FETCH FIRST` cắt sau cùng.',
      },
    ],
  },
  {
    slug: 'aggregate-group',
    title: 'Hàm tổng hợp và GROUP BY',
    level: 'Trung cấp',
    summary:
      'COUNT, SUM, AVG, MIN, MAX biến nhiều dòng thành một con số, rồi GROUP BY tách con số đó theo từng nhóm.',
    blocks: [
      {
        kind: 'text',
        text: 'Hàm tổng hợp đọc nhiều dòng rồi trả về một giá trị. `COUNT` đếm, `SUM` cộng, `AVG` lấy trung bình, `MIN` và `MAX` lấy nhỏ nhất và lớn nhất. Không có `GROUP BY`, cả bảng là một nhóm và kết quả chỉ có một dòng.',
      },
      {
        kind: 'code',
        sql: 'SELECT COUNT(*)              AS so_tk,\n       SUM(LEDGER_BALANCE)    AS tong,\n       AVG(LEDGER_BALANCE)    AS tb,\n       MAX(LEDGER_BALANCE)    AS cao_nhat,\n       MIN(LEDGER_BALANCE)    AS thap_nhat\nFROM IST_ACCOUNT;',
        caption: 'Một dòng tóm tắt toàn bộ tài khoản',
      },
      { kind: 'heading', text: 'COUNT(*) khác COUNT(cột) và COUNT(DISTINCT)' },
      {
        kind: 'text',
        text: '`COUNT(*)` đếm dòng, kể cả dòng có ô trống. `COUNT(WORK_EMAIL_1)` đếm những dòng mà email không phải `NULL`, nên khách chưa có email không được tính. `COUNT(DISTINCT CITY)` đếm số giá trị khác nhau, không đếm số địa chỉ.',
      },
      {
        kind: 'code',
        sql: 'SELECT COUNT(*)                 AS so_khach,\n       COUNT(WORK_EMAIL_1)      AS co_email,\n       COUNT(DISTINCT ADDRESS_ID) AS so_dia_chi\nFROM CMS_CUSTOMER_EXT;',
      },
      {
        kind: 'text',
        text: '`SUM`, `AVG`, `MIN`, `MAX` bỏ qua `NULL`. `AVG` chia cho số giá trị không rỗng, không chia cho số dòng nếu có ô trống. `SUM` của một cột toàn `NULL` ra `NULL`, không ra 0.',
      },
      { kind: 'heading', text: 'Mỗi nhóm một dòng' },
      {
        kind: 'text',
        text: '`GROUP BY CURRENCY_CODE` chia bảng thành từng chồng theo mã tiền, rồi tính hàm tổng hợp trên từng chồng. Kết quả có một dòng cho `704`, một dòng cho `840`.',
      },
      {
        kind: 'code',
        sql: 'SELECT CURRENCY_CODE,\n       COUNT(*)            AS so_luong,\n       SUM(LEDGER_BALANCE) AS tong_so_du\nFROM IST_ACCOUNT\nGROUP BY CURRENCY_CODE;',
      },
      {
        kind: 'text',
        text: 'Quy tắc: cột nào hiện trong `SELECT` mà không nằm trong hàm tổng hợp thì phải có trong `GROUP BY`. `CURRENCY_CODE` ở ví dụ trên là cột đó. Nếu bạn viết thêm `LEDGER_BALANCE` mà không gom và cũng không bọc trong `SUM`/`MAX`, Oracle không biết phải lấy số dư của dòng nào trong nhóm.',
      },
      {
        kind: 'text',
        text: '`WHERE` chạy trước khi chia nhóm. Nó bỏ từng giao dịch không thỏa, rồi `GROUP BY` mới đếm những gì còn lại. Muốn “chỉ giao dịch phí thành công, đếm theo chi nhánh” thì lọc trạng thái trước:',
      },
      {
        kind: 'code',
        sql: "SELECT BRANCH, COUNT(*) AS so_gd, SUM(AMOUNT) AS tong\nFROM CMS_FEE_TRANSACTION\nWHERE STATUS = 'S'\nGROUP BY BRANCH;",
      },
      {
        kind: 'tip',
        text: 'Trong Oracle, `ORDER BY` được phép dùng bí danh đã đặt trong `SELECT`. `GROUP BY` thì nhóm theo đúng biểu thức, không nhóm theo bí danh. Khi biểu thức dài, lặp lại biểu thức đó ở cả `SELECT` lẫn `GROUP BY`.',
      },
    ],
  },
  {
    slug: 'having',
    title: 'Lọc nhóm với HAVING',
    level: 'Trung cấp',
    summary:
      'WHERE lọc từng dòng. HAVING lọc sau khi đã đếm hoặc cộng xong — dùng khi điều kiện là một con số tổng hợp.',
    blocks: [
      {
        kind: 'text',
        text: 'Câu “khách nào có nhiều hơn một tài khoản?” không lọc được bằng `WHERE`. Lúc đang xét từng dòng quan hệ, số lượng tài khoản của khách đó chưa tồn tại. Phải đếm xong, rồi mới bỏ những nhóm có `COUNT(*)` không đạt.',
      },
      {
        kind: 'text',
        text: 'Thứ tự máy làm việc: `FROM` lấy bảng, `WHERE` bỏ dòng, `GROUP BY` chia nhóm, hàm tổng hợp tính trên từng nhóm, `HAVING` bỏ nhóm, rồi mới tới `SELECT`, `ORDER BY` và `FETCH FIRST`.',
      },
      {
        kind: 'code',
        sql: "SELECT REL_ID AS cif, COUNT(*) AS so_tk\nFROM IST_ENTITY_REL\nWHERE ENTITY_TYPE = 'ACCT' AND REL_TYPE = 'CUST'\nGROUP BY REL_ID\nHAVING COUNT(*) > 1;",
        caption: 'Chỉ những khách có từ 2 tài khoản',
      },
      { kind: 'heading', text: 'WHERE và HAVING trong cùng một câu' },
      {
        kind: 'text',
        text: 'Lọc dòng bằng `WHERE`, lọc nhóm bằng `HAVING`. Ví dụ: bỏ giao dịch phí thất bại trước, cộng phí từng chi nhánh, rồi chỉ giữ chi nhánh có tổng trên 100000.',
      },
      {
        kind: 'code',
        sql: "SELECT BRANCH, SUM(AMOUNT) AS tong_phi\nFROM CMS_FEE_TRANSACTION\nWHERE STATUS = 'S'\nGROUP BY BRANCH\nHAVING SUM(AMOUNT) > 100000;",
      },
      {
        kind: 'text',
        text: '`HAVING` cũng dùng `AND` / `OR` khi một nhóm phải thỏa nhiều điều kiện tổng hợp cùng lúc: vừa đông tài khoản, vừa có tổng số dư lớn.',
      },
      {
        kind: 'code',
        sql: "SELECT r.REL_ID AS cif,\n       COUNT(*) AS so_tk,\n       SUM(a.LEDGER_BALANCE) AS tong\nFROM IST_ENTITY_REL r\nJOIN IST_ACCOUNT a ON a.ENTITY_ID = r.ENTITY_ID\nWHERE r.ENTITY_TYPE = 'ACCT' AND r.REL_TYPE = 'CUST'\nGROUP BY r.REL_ID\nHAVING COUNT(*) > 1\n   AND SUM(a.LEDGER_BALANCE) > 100000000;",
      },
      {
        kind: 'text',
        text: 'Viết `WHERE COUNT(*) > 1` là sai thứ tự: điều kiện đó chưa tính được ở bước lọc dòng. Đưa mọi điều kiện trên từng dòng (`STATUS`, `CITY`, `LEDGER_BALANCE` của chính dòng đó) xuống `WHERE`. Đưa điều kiện trên `COUNT`, `SUM`, `AVG` xuống `HAVING`.',
      },
      {
        kind: 'tip',
        text: 'Trong `HAVING`, viết lại hàm tổng hợp (`HAVING COUNT(*) > 1`). Oracle không dùng bí danh của `SELECT` ở `HAVING`. Đáp án chấm theo kết quả, còn thói quen này chạy đúng trên Oracle.',
      },
    ],
  },
  {
    slug: 'join',
    title: 'Kết nhiều bảng với JOIN',
    level: 'Trung cấp',
    summary:
      'Ghép khóa giữa các bảng CMS/IST, phân biệt INNER JOIN với LEFT JOIN, nối ba bảng và tự nối thẻ chính-phụ.',
    blocks: [
      {
        kind: 'text',
        text: 'Tên khách nằm ở `CMS_CUSTOMER_EXT`, số dư nằm ở `IST_ACCOUNT`. Không bảng nào chứa đủ cả hai. Quan hệ tài khoản–khách nằm ở `IST_ENTITY_REL`: `ENTITY_TYPE = \'ACCT\'`, `REL_TYPE = \'CUST\'`, `REL_SUBTYPE = \'00\'`, `ENTITY_ID` là số tài khoản, `REL_ID` là CIF. Thẻ nối khách cùng cách với `ENTITY_TYPE = \'CARD\'`. Tài khoản chính của thẻ dùng `REL_TYPE = \'ACCT\'` và `REL_SUBTYPE = \'PRIMARY\'`.',
      },
      {
        kind: 'text',
        text: 'Bí danh ngắn (`a`, `c`, `r`) bắt buộc khi hai bảng có cột trùng tên như `ENTITY_ID`, và nên dùng ngay cả khi không trùng để biết cột thuộc bảng nào. `ON` là điều kiện ghép, không phải bộ lọc nghiệp vụ.',
      },
      {
        kind: 'code',
        sql: "SELECT a.ENTITY_ID, c.CUSTOMER_NAME, a.LEDGER_BALANCE\nFROM IST_ACCOUNT a\nJOIN IST_ENTITY_REL r\n  ON r.ENTITY_TYPE = 'ACCT' AND r.REL_TYPE = 'CUST' AND r.ENTITY_ID = a.ENTITY_ID\nJOIN CMS_CUSTOMER_EXT c\n  ON c.ENTITY_ID = r.REL_ID;",
        caption: 'Mỗi tài khoản kèm tên chủ',
      },
      { kind: 'heading', text: 'INNER JOIN bỏ phía không có cặp' },
      {
        kind: 'text',
        text: '`JOIN` viết tắt của `INNER JOIN`: chỉ giữ dòng tìm được cặp ở cả hai bảng. Khách chưa mở tài khoản không có dòng trong `IST_ENTITY_REL`, nên biến mất khỏi kết quả trên. Muốn thấy cả những khách đó, dùng `LEFT JOIN`: giữ mọi dòng của bảng bên trái, và điền `NULL` ở các cột bên phải nếu không có cặp.',
      },
      {
        kind: 'code',
        sql: "SELECT c.CUSTOMER_NAME, r.ENTITY_ID AS so_tk\nFROM CMS_CUSTOMER_EXT c\nLEFT JOIN IST_ENTITY_REL r\n  ON r.ENTITY_TYPE = 'ACCT' AND r.REL_TYPE = 'CUST' AND r.REL_ID = c.ENTITY_ID;",
        caption: 'Khách chưa có tài khoản vẫn còn, so_tk là NULL',
      },
      {
        kind: 'text',
        text: 'Để chỉ lấy khách chưa có tài khoản, giữ `LEFT JOIN` rồi lọc `r.ENTITY_ID IS NULL`. Nếu lọc `r.ENTITY_ID IS NULL` sau `INNER JOIN` thì không còn dòng nào, vì các dòng không khớp đã bị INNER JOIN loại từ trước.',
      },
      { kind: 'heading', text: 'Đếm kể cả nhóm bằng 0' },
      {
        kind: 'text',
        text: 'Sau `LEFT JOIN`, khách không có tài khoản vẫn chiếm một dòng, nhưng mọi cột của quan hệ đều `NULL`. `COUNT(*)` đếm dòng đó thành 1 — sai, vì họ có 0 tài khoản. `COUNT(r.ENTITY_ID)` bỏ qua `NULL`, nên ra 0. Đây là lý do bài “kể cả khách chưa có tài khoản” không được dùng `COUNT(*)`.',
      },
      {
        kind: 'code',
        sql: "SELECT c.CUSTOMER_NAME,\n       COUNT(r.ENTITY_ID) AS so_tk\nFROM CMS_CUSTOMER_EXT c\nLEFT JOIN IST_ENTITY_REL r\n  ON r.ENTITY_TYPE = 'ACCT' AND r.REL_TYPE = 'CUST' AND r.REL_ID = c.ENTITY_ID\nGROUP BY c.CUSTOMER_NAME\nORDER BY so_tk, c.CUSTOMER_NAME;",
      },
      { kind: 'heading', text: 'Nối tiếp ba bảng' },
      {
        kind: 'text',
        text: 'Giao dịch phí có sẵn mã chi nhánh ở `CMS_FEE_TRANSACTION.BRANCH`. Đường đi sang tên chi nhánh là `CMS_FEE_TRANSACTION.BRANCH` → `IST_BRANCH.BRANCH_ID`. Mỗi `JOIN` nối thêm một bảng. `GROUP BY` đặt sau khi các bảng đã ghép xong.',
      },
      {
        kind: 'code',
        sql: 'SELECT b.BRANCH_NAME,\n       SUM(t.AMOUNT) AS tong_phi\nFROM CMS_FEE_TRANSACTION t\nJOIN IST_BRANCH b ON b.BRANCH_ID = t.BRANCH\nGROUP BY b.BRANCH_NAME\nORDER BY tong_phi DESC;',
      },
      { kind: 'heading', text: 'Một bảng nối với chính nó' },
      {
        kind: 'text',
        text: '`CMS_CARD_EXT.CARD_PRIMARY` cũng là một `ENTITY_ID` của thẻ. Để hiện số thẻ phụ cạnh thẻ chính, hãy coi `CMS_CARD_EXT` như hai bảng: `p` là thẻ phụ, `c` là thẻ chính. `INNER JOIN` chỉ giữ thẻ phụ. `LEFT JOIN` từ thẻ chính giữ cả thẻ chưa có thẻ phụ, lúc đó cột thẻ phụ là `NULL`.',
      },
      {
        kind: 'code',
        sql: 'SELECT c.ENTITY_ID AS the_chinh,\n       p.ENTITY_ID AS the_phu\nFROM CMS_CARD_EXT c\nLEFT JOIN CMS_CARD_EXT p ON p.CARD_PRIMARY = c.ENTITY_ID;',
      },
      {
        kind: 'tip',
        text: 'Điều kiện khóa luôn nằm ở `ON`. Điều kiện nghiệp vụ như “chỉ tài khoản STATUS = 00” hoặc “chỉ phí STATUS = S” nên để ở `WHERE`, trừ khi bạn cố tình lọc bảng bên phải của `LEFT JOIN` — lúc đó đặt ở `ON` nếu không muốn biến `LEFT JOIN` thành `INNER JOIN`.',
      },
    ],
  },
  {
    slug: 'case',
    title: 'Rẽ nhánh với CASE',
    level: 'Trung cấp',
    summary:
      'Gắn nhãn từng dòng bằng CASE, và đếm theo điều kiện bằng SUM(CASE ...).',
    blocks: [
      {
        kind: 'text',
        text: '`CASE` là câu lệnh if của SQL, dùng được trong `SELECT`. Nó không lọc bớt dòng. Mỗi dòng vẫn còn, nhưng thêm một cột chữ do bạn đặt. Máy xét `WHEN` từ trên xuống và dừng ở điều kiện đầu tiên đúng.',
      },
      {
        kind: 'text',
        text: 'Vì dừng ở nhánh đầu đúng, thứ tự `WHEN` quyết định kết quả. “Số dư từ 100 triệu” phải đứng trước “từ 10 triệu”. Nếu đảo ngược, một tài khoản 150 triệu dính nhánh 10 triệu và bị gọi là trung bình.',
      },
      {
        kind: 'code',
        sql: "SELECT ENTITY_ID,\n       LEDGER_BALANCE,\n       CASE\n         WHEN LEDGER_BALANCE >= 100000000 THEN 'Cao'\n         WHEN LEDGER_BALANCE >= 10000000  THEN 'Trung binh'\n         ELSE 'Thap'\n       END AS phan_loai\nFROM IST_ACCOUNT\nORDER BY LEDGER_BALANCE DESC;",
        caption: 'ELSE bắt mọi dòng không khớp các WHEN phía trên',
      },
      { kind: 'heading', text: 'Đếm có điều kiện' },
      {
        kind: 'text',
        text: 'Muốn trên một dòng vừa có tổng số tài khoản, vừa có số tài khoản đang hoạt động, không thể `WHERE STATUS = \'00\'` vì lọc đó làm mất các tài khoản khác khỏi `COUNT(*)`. Thay vào đó, mỗi dòng đóng góp 1 hoặc 0 vào một tổng:',
      },
      {
        kind: 'code',
        sql: "SELECT\n  COUNT(*) AS tong_tk,\n  SUM(CASE WHEN STATUS = '00' THEN 1 ELSE 0 END) AS dang_hoat_dong,\n  SUM(CASE WHEN STATUS <> '00' THEN 1 ELSE 0 END) AS khac\nFROM IST_ISS_ENTITY\nWHERE ENTITY_TYPE = 'ACCT';",
      },
      {
        kind: 'text',
        text: 'Cùng mẫu đó gắn với `JOIN` và `GROUP BY` khi cần một dòng cho mỗi chi nhánh. `COUNT(*)` đếm mọi tài khoản của chi nhánh. `SUM(CASE ...)` chỉ cộng 1 với tài khoản STATUS = 00.',
      },
      {
        kind: 'code',
        sql: "SELECT b.BRANCH_NAME,\n       COUNT(*) AS tong_tk,\n       SUM(CASE WHEN e.STATUS = '00' THEN 1 ELSE 0 END) AS tk_hoat_dong\nFROM IST_ISS_ENTITY e\nJOIN IST_BRANCH b ON b.BRANCH_ID = e.BRANCH_ID\nWHERE e.ENTITY_TYPE = 'ACCT'\nGROUP BY b.BRANCH_NAME\nORDER BY b.BRANCH_NAME;",
      },
      {
        kind: 'tip',
        text: '`CASE` đổi giá trị của cột, không quyết định dòng nào được in. Muốn bỏ dòng, dùng `WHERE`. Muốn bỏ cả nhóm, dùng `HAVING`.',
      },
    ],
  },
  {
    slug: 'ham-oracle',
    title: 'NVL và nối chuỗi',
    level: 'Nâng cao',
    summary:
      'Thay NULL bằng NVL hoặc COALESCE, và nối chuỗi bằng ||.',
    blocks: [
      {
        kind: 'text',
        text: 'Oracle có sẵn các hàm xử lý giá trị thiếu. Chúng dùng trong `SELECT`, `WHERE` hoặc `GROUP BY` như một biểu thức bình thường. Khi câu `SELECT` không đọc bảng nghiệp vụ, Oracle vẫn cần `FROM dual`.',
      },
      { kind: 'heading', text: 'NVL và COALESCE' },
      {
        kind: 'text',
        text: "`NVL(WORK_EMAIL_1, 'chua co')` trả về email nếu có, và trả về chữ thay thế nếu email là `NULL`. `COALESCE(a, b, c)` làm cùng việc nhưng nhận nhiều phương án, lấy giá trị không `NULL` đầu tiên. Cả hai không sửa bảng, chỉ đổi giá trị trên kết quả.",
      },
      {
        kind: 'code',
        sql: "SELECT CUSTOMER_NAME,\n       NVL(WORK_EMAIL_1, 'chua co') AS email\nFROM CMS_CUSTOMER_EXT;",
      },
      { kind: 'heading', text: 'Nối chuỗi' },
      {
        kind: 'text',
        text: 'Toán tử `||` ghép chuỗi. Nếu một vế là `NULL`, cả biểu thức thành `NULL` — khách chưa có email sẽ làm mất luôn họ tên nếu bạn nối thẳng với email. Bọc `NVL` quanh phần có thể trống.',
      },
      {
        kind: 'code',
        sql: "SELECT CUSTOMER_NAME || ' - ' || CUSTOMER_GROUP_CODE AS thong_tin\nFROM CMS_CUSTOMER_EXT;",
      },
      {
        kind: 'code',
        sql: "SELECT CUSTOMER_NAME || ' <' || NVL(WORK_EMAIL_1, 'khong co email') || '>' AS lien_he\nFROM CMS_CUSTOMER_EXT;",
      },
    ],
  },
  {
    slug: 'subquery',
    title: 'Truy vấn con',
    level: 'Nâng cao',
    summary:
      'Truy vấn lồng trong truy vấn: so với trung bình, IN / NOT IN, NOT EXISTS, và truy vấn tương quan.',
    blocks: [
      {
        kind: 'text',
        text: 'Truy vấn con là một `SELECT` đặt trong ngoặc, bên trong câu khác. Câu trong ngoặc chạy ra một giá trị hoặc một tập dòng. Câu bên ngoài dùng kết quả đó để lọc. Đọc từ trong ra ngoài.',
      },
      { kind: 'heading', text: 'Truy vấn vô hướng: một giá trị' },
      {
        kind: 'text',
        text: 'Khi chỗ cần một con số, truy vấn con phải trả về đúng một cột và đúng một dòng. `AVG`, `MAX`, `MIN`, `SUM`, `COUNT` đều hợp lệ. Câu dưới so từng số dư với một ngưỡng được tính từ chính bảng `IST_ACCOUNT`.',
      },
      {
        kind: 'code',
        sql: 'SELECT ENTITY_ID, LEDGER_BALANCE\nFROM IST_ACCOUNT\nWHERE LEDGER_BALANCE > (SELECT AVG(LEDGER_BALANCE) FROM IST_ACCOUNT)\nORDER BY LEDGER_BALANCE DESC;',
        caption: 'Cao hơn số dư trung bình toàn hệ thống',
      },
      {
        kind: 'text',
        text: 'Cùng kiểu đó để tìm đúng tài khoản cao nhất: so sánh với `MAX`, không cần `ORDER BY` nếu bạn muốn mọi tài khoản hòa mức cao nhất. Cũng có thể đặt truy vấn vô hướng ngay trong `SELECT` để dựng một dòng báo cáo gồm nhiều chỉ số độc lập.',
      },
      {
        kind: 'code',
        sql: 'SELECT\n  (SELECT COUNT(*) FROM CMS_CUSTOMER_EXT) AS so_kh,\n  (SELECT COUNT(*) FROM IST_ACCOUNT)      AS so_tk,\n  (SELECT SUM(LEDGER_BALANCE) FROM IST_ACCOUNT) AS tong_so_du\nFROM dual;',
        caption: 'Ba câu hỏi, một dòng kết quả. FROM dual vì câu ngoài không đọc bảng nghiệp vụ',
      },
      { kind: 'heading', text: 'IN và NOT IN' },
      {
        kind: 'text',
        text: '`IN (SELECT ...)` đúng khi giá trị bên ngoài có mặt trong tập bên trong. `NOT IN` đúng khi không có mặt. Tập đó phải là một cột. Ví dụ khách chưa có thẻ là khách có `ENTITY_ID` không nằm trong cột `REL_ID` của quan hệ thẻ–khách.',
      },
      {
        kind: 'code',
        sql: "SELECT CUSTOMER_NAME\nFROM CMS_CUSTOMER_EXT\nWHERE ENTITY_ID NOT IN (\n  SELECT REL_ID FROM IST_ENTITY_REL\n  WHERE ENTITY_TYPE = 'CARD' AND REL_TYPE = 'CUST'\n);",
      },
      {
        kind: 'text',
        text: 'Có một bẫy: nếu tập con chứa dù chỉ một `NULL`, `NOT IN` không còn dòng nào đúng, vì so sánh với `NULL` là không xác định. `REL_ID` trong dữ liệu này không `NULL` nên câu trên an toàn. Khi cột có thể trống, dùng `NOT EXISTS` thay cho `NOT IN`.',
      },
      { kind: 'heading', text: 'EXISTS và NOT EXISTS' },
      {
        kind: 'text',
        text: '`EXISTS` không quan tâm truy vấn con trả về cột gì. Nó chỉ hỏi “có ít nhất một dòng không?”. Quy ước viết `SELECT 1`. Câu con được phép dùng cột của câu ngoài: đó là truy vấn tương quan, chạy lại cho từng dòng bên ngoài.',
      },
      {
        kind: 'code',
        sql: "SELECT a.ENTITY_ID\nFROM IST_ACCOUNT a\nWHERE NOT EXISTS (\n  SELECT 1\n  FROM IST_ENTITY_REL r\n  WHERE r.ENTITY_TYPE = 'CARD'\n    AND r.REL_TYPE = 'ACCT'\n    AND r.REL_ID = a.ENTITY_ID\n);",
        caption: 'Tài khoản chưa gắn thẻ nào',
      },
      {
        kind: 'text',
        text: 'Cùng ý “chưa từng” nhưng đường đi dài hơn: một khách chưa từng bị thu phí thất bại nghĩa là không tồn tại giao dịch `STATUS = \'F\'` trên bất kỳ tài khoản nào của họ. Truy vấn con phải tự nối quan hệ tài khoản–khách với `CMS_FEE_TRANSACTION`, rồi buộc CIF bằng khách đang xét.',
      },
      {
        kind: 'code',
        sql: "SELECT c.CUSTOMER_NAME\nFROM CMS_CUSTOMER_EXT c\nWHERE NOT EXISTS (\n  SELECT 1\n  FROM IST_ENTITY_REL r\n  JOIN CMS_FEE_TRANSACTION t ON t.ACCOUNT_NUMBER = r.ENTITY_ID\n  WHERE r.ENTITY_TYPE = 'ACCT'\n    AND r.REL_TYPE = 'CUST'\n    AND r.REL_ID = c.ENTITY_ID\n    AND t.STATUS = 'F'\n);",
      },
      { kind: 'heading', text: 'So với trung bình của chính nhóm đó' },
      {
        kind: 'text',
        text: '“Cao hơn trung bình toàn hệ thống” chỉ cần một số. “Cao hơn trung bình của cùng mã tiền” thì mỗi dòng ngoài có một ngưỡng khác nhau. Truy vấn con nhận `CURRENCY_CODE` của dòng đang xét. Bí danh `a` là dòng ngoài, `a2` là bản sao dùng để tính trung bình, tránh nhập hai bảng cùng tên.',
      },
      {
        kind: 'code',
        sql: 'SELECT a.ENTITY_ID, a.CURRENCY_CODE, a.LEDGER_BALANCE\nFROM IST_ACCOUNT a\nWHERE a.LEDGER_BALANCE > (\n  SELECT AVG(a2.LEDGER_BALANCE)\n  FROM IST_ACCOUNT a2\n  WHERE a2.CURRENCY_CODE = a.CURRENCY_CODE\n);',
      },
      {
        kind: 'tip',
        text: 'Truy vấn con trong `FROM` được đặt bí danh và dùng như một bảng. Khi câu đã có tên riêng và được dùng nhiều lần, viết thành CTE ở bài sau sẽ dễ đọc hơn là lồng thêm một tầng ngoặc.',
      },
    ],
  },
  {
    slug: 'cte-union',
    title: 'CTE và UNION',
    level: 'Nâng cao',
    summary:
      'WITH đặt tên cho một kết quả để dùng lại. UNION chồng hai kết quả thành một danh sách.',
    blocks: [
      {
        kind: 'text',
        text: 'CTE (Common Table Expression) bắt đầu bằng `WITH tên AS (SELECT ...)`. Phần trong ngoặc không chạy một mình để in ra. Nó tạo một bảng tạm, chỉ sống trong câu lệnh đó, và câu `SELECT` phía sau đọc bảng tạm như đọc bảng thật. Dùng CTE khi cùng một kết quả phải xuất hiện hai lần, hoặc khi câu lồng quá sâu để đọc.',
      },
      {
        kind: 'text',
        text: 'Bài toán điển hình: tổng số dư từng chi nhánh, rồi chỉ giữ chi nhánh có tổng cao hơn trung bình của các tổng đó. Trung bình phải tính trên kết quả đã gom, không phải trên từng tài khoản. Đặt kết quả gom vào `bt`, rồi vừa đọc `bt` vừa lấy `AVG(tong)` của chính `bt`.',
      },
      {
        kind: 'code',
        sql: "WITH bt AS (\n  SELECT b.BRANCH_NAME AS BRANCH_NAME,\n         SUM(a.LEDGER_BALANCE) AS tong\n  FROM IST_ACCOUNT a\n  JOIN IST_ISS_ENTITY e\n    ON e.ENTITY_TYPE = 'ACCT' AND e.ENTITY_ID = a.ENTITY_ID\n  JOIN IST_BRANCH b ON b.BRANCH_ID = e.BRANCH_ID\n  GROUP BY b.BRANCH_NAME\n)\nSELECT BRANCH_NAME, tong\nFROM bt\nWHERE tong > (SELECT AVG(tong) FROM bt)\nORDER BY tong DESC;",
        caption: 'Chi nhánh có tổng số dư trên mức trung bình các chi nhánh',
      },
      {
        kind: 'text',
        text: 'Có thể khai báo nhiều CTE, ngăn bằng dấu phẩy: `WITH a AS (...), b AS (...) SELECT ...`. CTE sau được phép đọc CTE trước. Không có dấu phẩy giữa CTE và câu `SELECT` chính.',
      },
      { kind: 'heading', text: 'UNION chồng hai tập' },
      {
        kind: 'text',
        text: '`UNION` ghép các dòng của hai câu `SELECT` thành một danh sách, rồi xóa dòng trùng. Hai câu phải có cùng số cột, và các cột tương ứng nên cùng kiểu. Tên cột của kết quả lấy theo câu thứ nhất.',
      },
      {
        kind: 'text',
        text: 'Thành phố của khách và thành phố của chi nhánh nằm ở `MASTER_ADDRESS`, nhưng gắn với hai loại `ADDRESS_ID` khác nhau. `UNION` cho một danh sách nơi có khách hoặc có chi nhánh, mỗi thành phố một lần. `UNION ALL` giữ nguyên dòng trùng và nhanh hơn khi bạn chắc không cần loại trùng, hoặc khi bạn cố tình đếm cả hai phía.',
      },
      {
        kind: 'code',
        sql: 'SELECT CITY FROM MASTER_ADDRESS WHERE ADDRESS_ID < 100\nUNION\nSELECT CITY FROM MASTER_ADDRESS WHERE ADDRESS_ID >= 100\nORDER BY CITY;',
        caption: 'Mỗi thành phố một dòng, dù xuất hiện ở cả địa chỉ khách lẫn chi nhánh',
      },
      {
        kind: 'tip',
        text: '`ORDER BY` của `UNION` đặt ở cuối cùng và áp cho cả danh sách đã ghép. Muốn cắt top N thì thêm `FETCH FIRST` sau `ORDER BY` đó.',
      },
    ],
  },
];

export function getLesson(slug: string): Lesson | undefined {
  return LESSONS.find((l) => l.slug === slug);
}
