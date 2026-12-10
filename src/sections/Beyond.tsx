import { assets } from '../lib/assets';
import { d } from '../lib/delay';

const body = "font-['Be_Vietnam_Pro:Regular'] text-[20px] not-italic";

/** 05 / Beyond (Figma node 7:48) — 1440 × 1515 */
export default function Beyond() {
  return (
    <section id="beyond" className="relative h-[1515px] w-[1440px] bg-[#101010]" data-node-id="7:48">
      <p
        className="absolute left-[72px] top-[1398px] w-[1296px] font-['Be_Vietnam_Pro:Regular'] text-[12px] leading-[18px] tracking-[0.12px] text-[#e6e1d8] not-italic [word-break:break-word]"
        data-node-id="7:242"
        data-reveal="fade"
      >
        JOJI @AUCKLAND NZ, 2023 - PHOTO TAKEN BY DOUG PETERS
      </p>

      {/* Joji on stage — frame-exact crop (1188 × 522) */}
      <div className="absolute left-0 top-[839px] h-[522px] w-[1188px]" data-node-id="2024:995">
        <div className="absolute left-0 top-0 h-[522px] w-[1188px] overflow-hidden" data-node-id="7:241" data-reveal="image">
          <div className="absolute inset-0" data-reveal-inner>
            <img alt="Joji trên sân khấu" src={assets.jojiOnStage} width={1188} height={522} className="pointer-events-none absolute left-0 top-0 block max-w-none" />
          </div>
        </div>
        <p
          className="absolute left-[65px] top-[265px] h-[201px] w-[423px] font-['Playfair_Display:Regular'] text-[53px] font-normal leading-[67px] text-[#e6e1d8] [word-break:break-word]"
          data-node-id="7:245"
          data-reveal="text"
          style={d(700)}
        >
          “Sau cùng, chúng ta chỉ muốn được thấu hiểu.”
        </p>
      </div>

      <div className="absolute left-[402px] top-[121px] h-[560px] w-[797px] leading-[32px] text-[#e6e1d8] [word-break:break-word]" data-node-id="2007:22">
        <p className={`absolute left-0 top-[182px] w-[797px] ${body}`} data-node-id="7:238" data-reveal="fade" style={d(200)}>
          Âm nhạc ấy không phải lúc nào cũng tiết chế; đôi khi Joji chọn một điệp khúc lớn đến mức khó có thể nghe như nhạc nền. Điều nhất quán hơn là anh ít khi quy định người nghe phải rút ra kết luận gì. Một bài có thể gợi lại chuyện tình cảm đối với người này, một tình bạn đã lặng lẽ chấm dứt đối với người khác. Sự đồng cảm đến từ việc nhận ra một cảm giác, chứ không đòi hỏi mọi người có cùng một câu chuyện.
        </p>
        <p className={`absolute left-0 top-[400px] w-[797px] ${body}`} data-node-id="7:239" data-reveal="fade" style={d(300)}>
          Có lẽ vì vậy mà dư âm không nhất thiết là câu hát ta thuộc nhất. Nó có thể là vài giây yên sau khi bản thu dừng, trước khi ta bật bài khác hoặc tháo tai nghe. Trong những giây ấy, một điều từng thấy khó nói bỗng có hình dáng rõ hơn. Bài hát không giải quyết được điều đó thay ta. Nhưng được nghe một giọng khác ở lại đủ lâu với cảm giác ấy, đôi khi, đã là một thay đổi.
        </p>
        <div className="absolute left-0 top-0 h-[160px] w-[797px]" data-node-id="2024:993">
          <p className={`absolute left-0 top-[96px] w-[797px] ${body}`} data-node-id="2024:992" data-reveal="fade" style={d(120)}>
            nhân vật cũ vẫn cho thấy một lựa chọn hiếm: một nghệ sĩ từng rất giỏi chiếm sự chú ý học cách làm việc với phần chú ý còn lại, sau khi tiếng động đã giảm đi.
          </p>
          <p className={`absolute left-[76px] top-0 w-[721px] ${body}`} data-node-id="2024:987" data-reveal="fade">
            {`ếu bắt đầu với Joji, có thể bạn sẽ không cần quay lại những năm YouTube để hiểu vì sao một ca khúc của anh làm mình chậm lại. Tiếng đàn mở đầu Glimpse of Us đã đủ dẫn vào câu chuyện. Nhưng đặt âm nhạc cạnh những `}
          </p>
          <p className="absolute left-0 top-[21px] w-[797px] font-['Playfair_Display:Regular'] text-[106px] font-normal" data-node-id="2024:989" data-reveal="fade">
            N
          </p>
        </div>
      </div>

      {/* Header */}
      <div className="absolute left-[72px] top-[69px] h-[182px] w-[1296px]" data-node-id="2024:997">
        <div className="absolute left-0 top-0 h-px w-[1296px] bg-[#78282e]" data-node-id="2007:21" data-reveal="line-x" />
        <div className="absolute left-0 top-[21px] h-[19px] w-[1076px] font-['Be_Vietnam_Pro:Medium'] text-[12px] leading-[19px] tracking-[0.7px] text-[#78282e] not-italic [word-break:break-word]" data-node-id="2024:994" data-reveal="fade" style={d(150)}>
          <p className="absolute left-0 top-0 w-[196px]" data-node-id="7:229">05</p>
          <p className="absolute left-[330px] top-0 w-[746px]" data-node-id="7:230">ĐIỀU CÒN LẠI SAU BÀI HÁT</p>
        </div>
        <div className="absolute left-0 top-[60px] h-[122px] w-[306px] [word-break:break-word]" data-node-id="2024:996">
          <h2
            className="absolute left-0 top-0 w-[306px] font-['Bodoni_Moda:SemiBold'] text-[64px] font-semibold leading-[70px] tracking-[-2.3px] text-[#e6e1d8]"
            data-node-id="7:233"
            data-reveal="text"
            style={d(200)}
          >
            BEYOND
          </h2>
          <p
            className="absolute left-0 top-[79px] w-[306px] font-['Playfair_Display:Italic'] text-[31px] font-normal italic leading-[43px] text-[#78282e]"
            data-node-id="7:234"
            data-reveal="fade"
            style={d(400)}
          >
            Dư âm.
          </p>
        </div>
      </div>
    </section>
  );
}
