import { useId } from "react";

const mainBlade =
  "M489 190C499 174 547 156 609 155C630 154 641 157 652 166C673 183 667 204 616 221C631 219 641 222 662 225C662 300 657 392 650 459C649 477 619 477 617 460C610 391 606 293 605 226C605 215 602 212 582 210L500 204C490 203 485 198 489 190Z";

export function Logo({ className }: { className?: string }) {
  const prefix = `oto-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const ids = {
    disc: `${prefix}-disc`,
    stem: `${prefix}-stem`,
    blend: `${prefix}-blend`,
    fade: `${prefix}-fade`,
  };
  return (
    <svg className={className} viewBox="193 151 888 330" role="img" aria-label="OTO">
      <defs>
        <linearGradient id={ids.disc} gradientUnits="userSpaceOnUse" x1="539" y1="166" x2="557" y2="216">
          <stop stopColor="#f2be82" />
          <stop offset=".56" stopColor="#df9a54" />
          <stop offset="1" stopColor="#d2883f" />
        </linearGradient>
        <linearGradient id={ids.stem} gradientUnits="userSpaceOnUse" x1="604" y1="332" x2="661" y2="332">
          <stop stopColor="#cf883f" />
          <stop offset=".35" stopColor="#e9aa68" />
          <stop offset="1" stopColor="#d18a40" />
        </linearGradient>
        <linearGradient id={ids.blend} gradientUnits="userSpaceOnUse" x2="0" y1="203" y2="255">
          <stop stopColor="white" />
          <stop offset="1" stopColor="black" />
        </linearGradient>
        <mask id={ids.fade} maskUnits="userSpaceOnUse" x="480" y="150" width="310" height="107">
          <path fill={`url(#${ids.blend})`} d="M480 150h310v107H480z" />
        </mask>
      </defs>
      <g>
        <path fill="currentColor" fillRule="evenodd" d="M511 325.5a157 151.5 0 1 1-314 0 157 151.5 0 1 1 314 0ZM477.5 325.5a123.5 119.5 0 1 0-247 0 123.5 119.5 0 1 0 247 0ZM1077 325.5a158.5 151.5 0 1 1-317 0 158.5 151.5 0 1 1 317 0ZM1043 325.5a124 119.5 0 1 0-248 0 124 119.5 0 1 0 248 0Z" />
        <path d={mainBlade} fill={`url(#${ids.stem}) #d99540`} />
        <path d={mainBlade} fill={`url(#${ids.disc}) #e3a25f`} mask={`url(#${ids.fade})`} />
        <path fill={`url(#${ids.disc}) #e3a25f`} d="M633 155C664 155 686 165 691 181C699 196 680 212 662 224L635 222C659 207 674 196 669 183C665 170 650 159 633 155ZM669 156C697 154 725 166 730 181C737 196 722 211 699 219L671 220C695 207 707 197 703 184C699 171 681 160 669 156ZM714 160C744 160 779 173 782 187C787 202 767 220 716 222C738 214 752 201 749 190C746 177 729 164 714 160Z" />
      </g>
    </svg>
  );
}
