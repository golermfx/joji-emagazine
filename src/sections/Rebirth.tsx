import { assets } from '../lib/assets';
import { d } from '../lib/delay';

const body = "font-['Be_Vietnam_Pro:Regular'] text-[20px] not-italic text-[#d0c5b4]";

/** 02 / Rebirth (Figma node 7:45) — 1440 × 1828 */
export default function Rebirth() {
  return (
    <section id="rebirth" className="relative h-[1828px] w-[1440px] bg-[#291619]" data-node-id="7:45">
      {/* Chapter label + rule */}
      <div className="absolute left-[67px] top-[44px] h-[19px] w-[1306px]" data-node-id="2015:885">
        <div className="absolute inset-0" data-reveal="fade">
          <p className="absolute left-0 top-0 whitespace-nowrap font-['Be_Vietnam_Pro:Medium'] text-[12px] leading-[19px] tracking-[0.7px] text-[#c76f5f] not-italic" data-node-id="7:147">
            02
          </p>
          <p className="absolute left-[42px] top-0 whitespace-nowrap font-['Be_Vietnam_Pro:Medium'] text-[12px] leading-[19px] tracking-[0.7px] text-[#c76f5f] not-italic" data-node-id="2015:886">
            TỪ MÀN HÌNH ĐẾN PHÒNG THU
          </p>
        </div>
        <img
          alt=""
          src={assets.line1}
          width={1037}
          height={1}
          className="absolute left-[269px] top-[8.5px] block max-w-none"
          data-node-id="2019:910"
          data-reveal="line-x"
          style={d(200)}
        />
      </div>

      {/* Title */}
      <div className="absolute left-[622px] top-[84px] h-[139px] w-[746px] [word-break:break-word]" data-node-id="2019:914">
        <h2
          className="absolute left-0 top-0 w-[746px] font-['Bodoni_Moda:SemiBold'] text-[96px] font-semibold leading-[95px] tracking-[-3.8px] text-[#d0c5b4]"
          data-node-id="7:151"
          data-reveal="text"
        >
          REBIRTH
        </h2>
        <p
          className="absolute left-0 top-[95px] w-[746px] font-['Playfair_Display:Italic'] text-[32px] font-normal italic leading-[44px] text-[#c76f5f]"
          data-node-id="7:152"
          data-reveal="fade"
          style={d(250)}
        >
          Tái sinh.
        </p>
      </div>

      {/* Body with drop cap */}
      <div className="absolute left-[622px] top-[256px] h-[406px] w-[749px] leading-[32px] [word-break:break-word]" data-node-id="2007:10">
        <p className={`absolute left-0 top-[214px] w-[736px] ${body}`} data-node-id="7:160" data-reveal="fade" style={d(240)}>
          Đến “BALLADS 1” năm 2018, cách hát dè dặt ấy được đặt trong một không gian rộng hơn. Có những bản nghe như một ý nghĩ vừa được ghi lại; cũng có những bài xây cả một đường đi đến điệp khúc. Sự không đồng đều về kích thước lại hợp với một album về quan hệ đổ vỡ: “Không phải lúc nào người ta cũng buồn theo cùng một cách. Đôi khi muốn thu mình lại, đôi khi lại muốn người kia nghe thấy rõ, kể cả khi đã quá muộn.”
        </p>
        <p className={`absolute left-0 top-[96px] w-[738px] ${body}`} data-node-id="2019:967" data-reveal="fade" style={d(120)}>
          trong đời một người khác. Câu hỏi được đặt gần như ngay từ đầu, nhưng bài hát không vội trả lời. Nó dành chỗ cho cảm giác lưỡng lự mà một cuộc đối thoại trực tiếp có thể sẽ làm biến mất.
        </p>
        <p className={`absolute left-[81px] top-0 w-[668px] ${body}`} data-node-id="2019:965" data-reveal="fade">
          {`ghe “In Tongues”, EP ra mắt năm 2017, rất khó tìm thấy dấu vết của lối gây chú ý từng làm Miller nổi tiếng. Trong “Will He”, Joji cất giọng trên một nền âm thanh mờ và thấp, hỏi về người sẽ đến sau mình `}
        </p>
        <p className="absolute left-0 top-[27px] w-[668px] font-['Playfair_Display:Bold'] text-[106px] font-bold text-[#c76f5f]" data-node-id="7:159" data-reveal="fade">
          N
        </p>
      </div>

      {/* In Tongues */}
      <div className="absolute left-[147px] top-[231px] h-[415px] w-[378px]" data-node-id="2007:11">
        <div className="absolute left-0 top-0 h-[385px] w-[378px] overflow-hidden" data-node-id="7:156" data-reveal="image">
          <div className="absolute inset-0" data-reveal-inner>
            <img alt="EP In Tongues" src={assets.inTongues} className="pointer-events-none absolute inset-0 size-full max-w-none object-cover" />
          </div>
        </div>
        <p
          className="absolute left-0 top-[397px] w-[378px] font-['Be_Vietnam_Pro:Regular'] text-[12px] leading-[18px] tracking-[0.12px] text-[#d0c5b4] not-italic [word-break:break-word]"
          data-node-id="7:157"
          data-reveal="fade"
          style={d(500)}
        >
          EP “IN TONGUES” - 2017
        </p>
      </div>

      {/* Slow Dancing in the Dark — CROP: 100% × 36.99% from y 15.55% */}
      <div className="absolute left-px top-[739px] h-[388px] w-[1439px] overflow-hidden" data-node-id="7:170" data-reveal="image" data-parallax-frame>
        <div className="absolute inset-0" data-reveal-inner>
          <img
            alt="Slow Dancing in the Dark"
            src={assets.slowDancing}
            className="pointer-events-none absolute left-0 top-[-163.12px] h-auto w-[1439px] max-w-none"
            data-parallax="0.14"
            data-parallax-min="-150"
            data-parallax-max="150"
          />
        </div>
      </div>

      {/* Pull quote */}
      <p
        className="absolute left-[182px] top-[1302px] w-[416px] font-['Playfair_Display:Medium_Italic'] text-[48px] font-medium italic leading-[67px] text-[#d0c5b4] [word-break:break-word]"
        data-node-id="7:163"
        data-reveal="text"
        style={d(200)}
      >
        Không còn tiếng cười lấp khoảng trống. Chỉ còn một giọng hát và những điều chưa nói.
      </p>
      <p
        className="absolute left-[159px] top-[1227px] h-[55px] w-[416px] font-['Playfair_Display:Medium_Italic'] text-[200px] font-medium italic leading-[130px] text-[#c76f5f] [word-break:break-word]"
        data-node-id="2019:911"
        data-reveal="fade"
      >
        “
      </p>

      <div className={`absolute left-[622px] top-[1215px] h-[472px] w-[636px] leading-[32px] [word-break:break-word] ${body}`} data-node-id="2007:12">
        <p className="absolute left-[8px] top-0 w-[644px]" data-node-id="7:166" data-reveal="fade">
          Bài hát “SLOW DANCING IN THE DARK” gom hai phản ứng ấy vào cùng một bản thu. Đoạn đầu kiềm chế, từng chữ gần như bị giữ lại; đến điệp khúc, tiếng tổng hợp và giọng hát cùng mở rộng. Điều đáng nhớ là sự nở ra của âm thanh không đi kèm một lời giải. Nhân vật có thể nói to hơn, nhưng không vì thế mà biết phải làm gì với mối quan hệ. Một điệp khúc thường hứa hẹn giải tỏa; ở đây, nó làm cho tình thế khó xử vang lâu hơn.
        </p>
        <p className="absolute left-[8px] top-[248px] w-[644px]" data-node-id="7:167" data-reveal="fade" style={d(150)}>
          Gọi đó là “tái sinh” dễ khiến ta hình dung một lần đổi vai dứt khoát. Trên thực tế, “In Tongues” và “BALLADS 1” cho thấy một quá trình thử xem giọng hát ấy chịu được bao nhiêu khoảng trống, bao nhiêu lớp âm thanh, bao nhiêu sức ép từ một câu hát lặp. Sự chuyển mình không chỉ nằm ở việc người nghe bỏ lại một hình ảnh cũ. Nó còn nằm ở việc Joji tìm ra cách giữ họ ở lại với một bài hát, sau khi sự tò mò về danh tính đã hết.
        </p>
      </div>

      {/* Vertical rule beside the quote */}
      <div className="absolute left-[149px] top-[1227px] h-[420px] w-px" data-node-id="2019:912" data-reveal="line-y" style={d(100)}>
        <img alt="" src={assets.line2} width={420} height={1} className="absolute left-[-209.5px] top-[209.5px] block max-w-none rotate-90" />
      </div>
    </section>
  );
}
