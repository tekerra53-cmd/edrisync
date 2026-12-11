const contourGroups = [
  {
    className: 'light-wave__contours light-wave__contours--upper',
    paths: [
      'M 315 496 C 431 441 496 372 590 340 C 706 300 763 213 902 184 C 946 175 979 152 1016 117',
      'M 298 514 C 425 457 488 390 579 359 C 699 318 758 232 895 203 C 945 192 981 172 1018 138',
      'M 282 532 C 418 474 480 408 568 378 C 692 337 752 251 889 223 C 943 210 982 191 1020 159',
      'M 267 550 C 410 491 471 425 557 397 C 685 356 747 270 883 243 C 941 228 983 211 1022 180',
      'M 251 568 C 403 508 462 443 546 416 C 678 375 741 290 876 263 C 939 246 984 230 1024 201',
      'M 236 586 C 395 525 453 460 535 435 C 670 394 735 309 869 283 C 936 265 985 250 1026 222',
    ],
  },
  {
    className: 'light-wave__contours light-wave__contours--middle',
    paths: [
      'M 125 721 C 240 681 319 610 410 563 C 516 508 576 525 662 481 C 766 428 802 349 917 320 C 957 310 991 289 1020 263',
      'M 111 740 C 229 698 308 630 399 583 C 507 528 568 544 654 502 C 760 451 797 370 910 341 C 954 329 990 310 1022 284',
      'M 97 759 C 218 716 297 649 389 603 C 498 548 560 563 646 523 C 753 473 791 391 903 362 C 951 348 990 330 1024 305',
      'M 83 778 C 207 733 287 669 378 623 C 489 569 552 582 638 544 C 746 495 785 412 896 384 C 948 367 990 351 1026 326',
      'M 69 797 C 196 750 276 688 367 644 C 480 589 543 601 630 565 C 739 517 779 433 889 406 C 945 387 990 372 1028 347',
      'M 55 816 C 185 767 266 707 357 664 C 471 610 535 619 622 586 C 732 539 773 454 882 428 C 942 407 990 393 1030 368',
      'M 41 835 C 174 784 255 726 346 684 C 462 630 527 638 614 607 C 725 561 767 475 875 450 C 939 427 990 414 1032 389',
    ],
  },
  {
    className: 'light-wave__contours light-wave__contours--lower',
    paths: [
      'M 247 843 C 352 761 421 693 503 644 C 603 584 686 598 758 539 C 831 479 851 423 938 389 C 972 376 1000 355 1027 328',
      'M 229 858 C 338 778 407 710 489 663 C 590 603 674 616 746 559 C 821 499 842 442 928 409 C 966 394 998 374 1029 349',
      'M 211 873 C 324 795 393 728 475 682 C 577 622 662 634 734 579 C 811 519 832 461 918 429 C 960 412 996 393 1031 370',
      'M 193 888 C 310 812 379 746 461 701 C 564 641 650 652 722 599 C 801 539 822 480 908 449 C 954 430 994 413 1033 391',
      'M 175 903 C 296 829 365 764 447 720 C 551 660 638 670 710 619 C 791 559 812 499 898 469 C 948 448 992 432 1035 412',
    ],
  },
  {
    className: 'light-wave__contours light-wave__contours--convergence',
    paths: [
      'M 93 752 C 230 684 350 593 470 587 C 557 583 603 641 681 631 C 791 617 866 507 1007 407',
      'M 75 776 C 213 706 337 612 458 606 C 550 602 596 660 674 651 C 784 638 854 527 1003 427',
      'M 58 800 C 196 729 323 632 446 626 C 542 621 589 679 668 670 C 777 658 841 547 999 447',
      'M 42 824 C 180 752 309 653 434 646 C 534 640 581 698 661 690 C 770 679 829 567 995 467',
    ],
  },
  {
    className: 'light-wave__contours light-wave__contours--foreground',
    paths: [
      'M 116 704 C 252 645 348 552 449 552 C 552 552 610 647 711 633 C 820 618 873 500 1007 398',
      'M 104 716 C 241 658 338 566 441 566 C 546 566 604 662 706 648 C 816 634 866 515 1004 412',
      'M 93 728 C 230 671 328 580 433 580 C 540 580 598 677 700 664 C 811 650 858 530 1001 426',
      'M 82 740 C 219 684 318 594 425 594 C 534 594 592 692 695 679 C 807 666 850 545 998 440',
    ],
  },
];

const ribbons = [
  {
    className: 'light-wave__ribbon light-wave__ribbon--one',
    d: 'M 115 746 C 250 671 337 548 478 493 C 598 446 654 465 733 376 C 802 298 833 234 1007 115 L 1007 254 C 884 337 860 398 787 455 C 686 535 619 503 523 556 C 387 632 305 737 171 800 Z',
  },
  {
    className: 'light-wave__ribbon light-wave__ribbon--three',
    d: 'M 53 626 C 175 584 249 523 340 471 C 441 414 510 421 592 362 C 678 300 716 233 827 201 C 908 178 949 141 1008 80 L 1008 160 C 944 229 900 264 841 285 C 739 323 710 385 625 437 C 534 494 463 477 374 528 C 281 581 215 651 96 692 Z',
  },
  {
    className: 'light-wave__ribbon light-wave__ribbon--five',
    d: 'M 24 686 C 156 635 250 533 365 506 C 484 477 550 533 643 522 C 770 508 820 399 1008 279 L 1008 354 C 852 462 816 551 700 584 C 590 615 514 548 397 582 C 286 614 210 706 57 753 Z',
  },
  {
    className: 'light-wave__ribbon light-wave__ribbon--six',
    d: 'M 158 800 C 255 707 344 598 456 578 C 553 561 604 630 703 619 C 808 607 859 510 1008 415 L 1008 493 C 875 576 826 671 719 692 C 608 714 549 648 468 668 C 369 693 294 787 226 833 Z',
  },
  {
    className: 'light-wave__ribbon light-wave__ribbon--eight',
    d: 'M 54 690 C 194 625 309 529 429 533 C 542 537 614 652 718 629 C 829 605 878 483 1008 375 L 1008 484 C 882 568 846 678 728 713 C 607 749 542 644 435 636 C 314 627 219 739 91 777 Z',
  },
];

const network = [
  [684, 159], [738, 132], [786, 158], [831, 111],
  [880, 140], [927, 103], [969, 134], [906, 190],
];

const links = [[0, 1], [1, 2], [1, 3], [2, 4], [3, 4], [3, 5], [4, 5], [4, 7], [5, 6], [6, 7]];
const ribbonNodes = [[571, 619], [644, 642], [729, 620]];

export default function LightWave() {
  return (
    <div className="light-wave" aria-hidden="true">
      <svg className="light-wave__svg" viewBox="0 0 1000 800" preserveAspectRatio="none">
        <defs>
          <linearGradient id="wave-glass-one" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#061b58" stopOpacity=".08" />
            <stop offset=".38" stopColor="#0d4caa" stopOpacity=".4" />
            <stop offset=".72" stopColor="#178fe0" stopOpacity=".29" />
            <stop offset="1" stopColor="#54eaff" stopOpacity=".1" />
          </linearGradient>
          <linearGradient id="wave-glass-two" x1="0" y1="0" x2="1" y2=".8">
            <stop offset="0" stopColor="#123a91" stopOpacity=".06" />
            <stop offset=".42" stopColor="#1479d4" stopOpacity=".36" />
            <stop offset=".76" stopColor="#28c3ee" stopOpacity=".23" />
            <stop offset="1" stopColor="#8af5ff" stopOpacity=".06" />
          </linearGradient>
          <linearGradient id="wave-edge" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#277cff" stopOpacity=".06" />
            <stop offset=".28" stopColor="#367fff" stopOpacity=".7" />
            <stop offset=".62" stopColor="#42d4ff" stopOpacity=".88" />
            <stop offset=".86" stopColor="#a4faff" stopOpacity=".56" />
            <stop offset="1" stopColor="#53caff" stopOpacity=".08" />
          </linearGradient>
          <linearGradient id="wave-thread" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#297dff" stopOpacity=".05" />
            <stop offset=".42" stopColor="#409bff" stopOpacity=".4" />
            <stop offset=".76" stopColor="#65eaff" stopOpacity=".68" />
            <stop offset="1" stopColor="#b6fbff" stopOpacity=".16" />
          </linearGradient>
          <radialGradient id="wave-atmosphere">
            <stop stopColor="#168fff" stopOpacity=".2" />
            <stop offset="1" stopColor="#168fff" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="wave-convergence" gradientUnits="userSpaceOnUse" cx="642" cy="641" r="242">
            <stop stopColor="#28eaff" stopOpacity=".56" />
            <stop offset=".2" stopColor="#129fff" stopOpacity=".38" />
            <stop offset=".5" stopColor="#0865ff" stopOpacity=".2" />
            <stop offset="1" stopColor="#0865ff" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="wave-convergence-core" gradientUnits="userSpaceOnUse" cx="642" cy="641" r="142">
            <stop stopColor="#b5fbff" stopOpacity=".7" />
            <stop offset=".12" stopColor="#36e3ff" stopOpacity=".62" />
            <stop offset=".4" stopColor="#149aff" stopOpacity=".32" />
            <stop offset="1" stopColor="#0871ff" stopOpacity="0" />
          </radialGradient>
          <filter id="wave-soft-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="9" />
          </filter>
          <filter id="wave-edge-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="2.6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="wave-point-glow" x="-300%" y="-300%" width="700%" height="700%">
            <feGaussianBlur stdDeviation="1.7" />
          </filter>
          <filter id="wave-convergence-glow" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="9" />
          </filter>
        </defs>

        <ellipse cx="784" cy="447" rx="360" ry="332" fill="url(#wave-atmosphere)" />
        <ellipse
          className="light-wave__convergence-halo"
          cx="642"
          cy="641"
          rx="268"
          ry="196"
          fill="url(#wave-convergence)"
          filter="url(#wave-convergence-glow)"
        />
        <g className="light-wave__surfaces">
          {ribbons.map((ribbon, index) => (
            <path
              key={ribbon.className}
              className={ribbon.className}
              d={ribbon.d}
              fill={index % 2 ? 'url(#wave-glass-two)' : 'url(#wave-glass-one)'}
            />
          ))}
          {ribbons.map((ribbon) => (
            <path
              key={`${ribbon.className}-glow`}
              d={ribbon.d}
              fill="none"
              stroke="url(#wave-edge)"
              strokeWidth="8"
              opacity=".18"
              filter="url(#wave-soft-glow)"
            />
          ))}
        </g>

        <ellipse
          className="light-wave__convergence-core"
          cx="642"
          cy="641"
          rx="154"
          ry="112"
          fill="url(#wave-convergence-core)"
        />

        <g className="light-wave__convergence-edges">
          <path d="M 214 753 C 359 674 454 590 559 593 C 650 596 687 659 765 618 C 836 581 876 492 1010 406" />
          <path d="M 171 711 C 312 643 407 563 512 557 C 612 551 665 615 743 580 C 827 542 870 450 1009 358" />
        </g>

        <g className="light-wave__threads">
          {contourGroups.map((group) => (
            <g key={group.className} className={group.className}>
              {group.paths.map((d, index) => (
                <path key={index} d={d} pathLength="1" />
              ))}
            </g>
          ))}
        </g>

        <g className="light-wave__edges">
          {ribbons.map((ribbon, index) => (
            <path
              key={ribbon.className}
              d={ribbon.d}
              fill="none"
              stroke="url(#wave-edge)"
              strokeWidth={index === 0 ? 1.15 : 0.75}
              filter={index === 0 ? 'url(#wave-edge-glow)' : undefined}
            />
          ))}
        </g>

        <g className="light-wave__ribbon-nodes">
          {ribbonNodes.map(([cx, cy], index) => (
            <g key={`${cx}-${cy}`} className={`light-wave__node light-wave__ribbon-node--${index}`}>
              <circle cx={cx} cy={cy} r="2.6" className="light-wave__node-halo" filter="url(#wave-point-glow)" />
              <circle cx={cx} cy={cy} r="1" className="light-wave__node-core" />
            </g>
          ))}
        </g>

        <g className="light-wave__network">
          {links.map(([start, end]) => (
            <line
              key={`${start}-${end}`}
              x1={network[start][0]}
              y1={network[start][1]}
              x2={network[end][0]}
              y2={network[end][1]}
            />
          ))}
          {network.map(([cx, cy], index) => (
            <g key={`${cx}-${cy}`} className={`light-wave__node light-wave__node--${index}`}>
              <circle cx={cx} cy={cy} r="3" className="light-wave__node-halo" filter="url(#wave-point-glow)" />
              <circle cx={cx} cy={cy} r="1.1" className="light-wave__node-core" />
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}
