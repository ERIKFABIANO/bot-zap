/**
 * ╔══════════════════════════════════════════════════════════════════╗
 * ║          POKÉMON MMORPG - INTEGRAÇÃO POKEAPI                   ║
 * ║  Cache inteligente + fallback para dados offline                ║
 * ╚══════════════════════════════════════════════════════════════════╝
 */



import localPokeApi from '../../../../../dadospokeapi/index.js';
import { buildStatusMoveData, defaultPpForPower, normalizeMoveKey } from './moveMeta.js';

// Map de IDs especiais > 10000 da PokeAPI oficial para seus nomes e espécies base
const SPECIAL_FORM_MAP = {
  10001: { name: 'deoxys-attack', base: 'deoxys', speciesId: 386 },
  10002: { name: 'deoxys-defense', base: 'deoxys', speciesId: 386 },
  10003: { name: 'deoxys-speed', base: 'deoxys', speciesId: 386 },
  10004: { name: 'wormadam-sandy', base: 'wormadam', speciesId: 413 },
  10005: { name: 'wormadam-trash', base: 'wormadam', speciesId: 413 },
  10006: { name: 'shaymin-sky', base: 'shaymin', speciesId: 492 },
  10007: { name: 'giratina-origin', base: 'giratina', speciesId: 487 },
  10008: { name: 'rotom-heat', base: 'rotom', speciesId: 479 },
  10009: { name: 'rotom-wash', base: 'rotom', speciesId: 479 },
  10010: { name: 'rotom-frost', base: 'rotom', speciesId: 479 },
  10011: { name: 'rotom-fan', base: 'rotom', speciesId: 479 },
  10012: { name: 'rotom-mow', base: 'rotom', speciesId: 479 },
  10013: { name: 'castform-sunny', base: 'castform', speciesId: 351 },
  10014: { name: 'castform-rainy', base: 'castform', speciesId: 351 },
  10015: { name: 'castform-snowy', base: 'castform', speciesId: 351 },
  10016: { name: 'basculin-blue-striped', base: 'basculin', speciesId: 550 },
  10017: { name: 'darmanitan-zen', base: 'darmanitan', speciesId: 555 },
  10018: { name: 'meloetta-pirouette', base: 'meloetta', speciesId: 648 },
  10019: { name: 'tornadus-therian', base: 'tornadus', speciesId: 641 },
  10020: { name: 'thundurus-therian', base: 'thundurus', speciesId: 642 },
  10021: { name: 'landorus-therian', base: 'landorus', speciesId: 645 },
  10022: { name: 'kyurem-black', base: 'kyurem', speciesId: 646 },
  10023: { name: 'kyurem-white', base: 'kyurem', speciesId: 646 },
  10024: { name: 'keldeo-resolute', base: 'keldeo', speciesId: 647 },
  10025: { name: 'meowstic-female', base: 'meowstic', speciesId: 678 },
  10026: { name: 'aegislash-blade', base: 'aegislash', speciesId: 681 },
  10027: { name: 'pumpkaboo-small', base: 'pumpkaboo', speciesId: 710 },
  10028: { name: 'pumpkaboo-large', base: 'pumpkaboo', speciesId: 710 },
  10029: { name: 'pumpkaboo-super', base: 'pumpkaboo', speciesId: 710 },
  10030: { name: 'gourgeist-small', base: 'gourgeist', speciesId: 711 },
  10031: { name: 'gourgeist-large', base: 'gourgeist', speciesId: 711 },
  10032: { name: 'gourgeist-super', base: 'gourgeist', speciesId: 711 },
  10033: { name: 'venusaur-mega', base: 'venusaur', speciesId: 3 },
  10034: { name: 'charizard-mega-x', base: 'charizard', speciesId: 6 },
  10035: { name: 'charizard-mega-y', base: 'charizard', speciesId: 6 },
  10036: { name: 'blastoise-mega', base: 'blastoise', speciesId: 9 },
  10037: { name: 'alakazam-mega', base: 'alakazam', speciesId: 65 },
  10038: { name: 'gengar-mega', base: 'gengar', speciesId: 94 },
  10039: { name: 'kangaskhan-mega', base: 'kangaskhan', speciesId: 115 },
  10040: { name: 'pinsir-mega', base: 'pinsir', speciesId: 127 },
  10041: { name: 'gyarados-mega', base: 'gyarados', speciesId: 130 },
  10042: { name: 'aerodactyl-mega', base: 'aerodactyl', speciesId: 142 },
  10043: { name: 'mewtwo-mega-x', base: 'mewtwo', speciesId: 150 },
  10044: { name: 'mewtwo-mega-y', base: 'mewtwo', speciesId: 150 },
  10045: { name: 'ampharos-mega', base: 'ampharos', speciesId: 181 },
  10046: { name: 'scizor-mega', base: 'scizor', speciesId: 212 },
  10047: { name: 'heracross-mega', base: 'heracross', speciesId: 214 },
  10048: { name: 'houndoom-mega', base: 'houndoom', speciesId: 229 },
  10049: { name: 'tyranitar-mega', base: 'tyranitar', speciesId: 248 },
  10050: { name: 'blaziken-mega', base: 'blaziken', speciesId: 257 },
  10051: { name: 'gardevoir-mega', base: 'gardevoir', speciesId: 282 },
  10052: { name: 'mawile-mega', base: 'mawile', speciesId: 303 },
  10053: { name: 'aggron-mega', base: 'aggron', speciesId: 306 },
  10054: { name: 'medicham-mega', base: 'medicham', speciesId: 308 },
  10055: { name: 'manectric-mega', base: 'manectric', speciesId: 310 },
  10056: { name: 'banette-mega', base: 'banette', speciesId: 354 },
  10057: { name: 'absol-mega', base: 'absol', speciesId: 359 },
  10058: { name: 'garchomp-mega', base: 'garchomp', speciesId: 445 },
  10059: { name: 'lucario-mega', base: 'lucario', speciesId: 448 },
  10060: { name: 'abomasnow-mega', base: 'abomasnow', speciesId: 460 },
  10061: { name: 'floette-eternal', base: 'floette', speciesId: 670 },
  10062: { name: 'latias-mega', base: 'latias', speciesId: 380 },
  10063: { name: 'latios-mega', base: 'latios', speciesId: 381 },
  10064: { name: 'swampert-mega', base: 'swampert', speciesId: 260 },
  10065: { name: 'sceptile-mega', base: 'sceptile', speciesId: 254 },
  10066: { name: 'sableye-mega', base: 'sableye', speciesId: 302 },
  10067: { name: 'altaria-mega', base: 'altaria', speciesId: 334 },
  10068: { name: 'gallade-mega', base: 'gallade', speciesId: 475 },
  10069: { name: 'audino-mega', base: 'audino', speciesId: 531 },
  10070: { name: 'sharpedo-mega', base: 'sharpedo', speciesId: 319 },
  10071: { name: 'slowbro-mega', base: 'slowbro', speciesId: 80 },
  10072: { name: 'steelix-mega', base: 'steelix', speciesId: 208 },
  10073: { name: 'pidgeot-mega', base: 'pidgeot', speciesId: 18 },
  10074: { name: 'glalie-mega', base: 'glalie', speciesId: 362 },
  10075: { name: 'diancie-mega', base: 'diancie', speciesId: 719 },
  10076: { name: 'metagross-mega', base: 'metagross', speciesId: 376 },
  10077: { name: 'kyogre-primal', base: 'kyogre', speciesId: 382 },
  10078: { name: 'groudon-primal', base: 'groudon', speciesId: 383 },
  10079: { name: 'rayquaza-mega', base: 'rayquaza', speciesId: 384 },
  10080: { name: 'pikachu-rock-star', base: 'pikachu', speciesId: 25 },
  10081: { name: 'pikachu-belle', base: 'pikachu', speciesId: 25 },
  10082: { name: 'pikachu-pop-star', base: 'pikachu', speciesId: 25 },
  10083: { name: 'pikachu-phd', base: 'pikachu', speciesId: 25 },
  10084: { name: 'pikachu-libre', base: 'pikachu', speciesId: 25 },
  10085: { name: 'pikachu-cosplay', base: 'pikachu', speciesId: 25 },
  10086: { name: 'hoopa-unbound', base: 'hoopa', speciesId: 720 },
  10087: { name: 'camerupt-mega', base: 'camerupt', speciesId: 323 },
  10088: { name: 'lopunny-mega', base: 'lopunny', speciesId: 428 },
  10089: { name: 'salamence-mega', base: 'salamence', speciesId: 373 },
  10090: { name: 'beedrill-mega', base: 'beedrill', speciesId: 15 },
  10091: { name: 'rattata-alola', base: 'rattata', speciesId: 19 },
  10092: { name: 'raticate-alola', base: 'raticate', speciesId: 20 },
  10093: { name: 'raticate-totem-alola', base: 'raticate', speciesId: 20 },
  10094: { name: 'pikachu-original-cap', base: 'pikachu', speciesId: 25 },
  10095: { name: 'pikachu-hoenn-cap', base: 'pikachu', speciesId: 25 },
  10096: { name: 'pikachu-sinnoh-cap', base: 'pikachu', speciesId: 25 },
  10097: { name: 'pikachu-unova-cap', base: 'pikachu', speciesId: 25 },
  10098: { name: 'pikachu-kalos-cap', base: 'pikachu', speciesId: 25 },
  10099: { name: 'pikachu-alola-cap', base: 'pikachu', speciesId: 25 },
  10100: { name: 'raichu-alola', base: 'raichu', speciesId: 26 },
  10101: { name: 'sandshrew-alola', base: 'sandshrew', speciesId: 27 },
  10102: { name: 'sandslash-alola', base: 'sandslash', speciesId: 28 },
  10103: { name: 'vulpix-alola', base: 'vulpix', speciesId: 37 },
  10104: { name: 'ninetales-alola', base: 'ninetales', speciesId: 38 },
  10105: { name: 'diglett-alola', base: 'diglett', speciesId: 50 },
  10106: { name: 'dugtrio-alola', base: 'dugtrio', speciesId: 51 },
  10107: { name: 'meowth-alola', base: 'meowth', speciesId: 52 },
  10108: { name: 'persian-alola', base: 'persian', speciesId: 53 },
  10109: { name: 'geodude-alola', base: 'geodude', speciesId: 74 },
  10110: { name: 'graveler-alola', base: 'graveler', speciesId: 75 },
  10111: { name: 'golem-alola', base: 'golem', speciesId: 76 },
  10112: { name: 'grimer-alola', base: 'grimer', speciesId: 88 },
  10113: { name: 'muk-alola', base: 'muk', speciesId: 89 },
  10114: { name: 'exeggutor-alola', base: 'exeggutor', speciesId: 103 },
  10115: { name: 'marowak-alola', base: 'marowak', speciesId: 105 },
  10116: { name: 'greninja-battle-bond', base: 'greninja', speciesId: 658 },
  10117: { name: 'greninja-ash', base: 'greninja', speciesId: 658 },
  10118: { name: 'zygarde-10-power-construct', base: 'zygarde', speciesId: 718 },
  10119: { name: 'zygarde-50-power-construct', base: 'zygarde', speciesId: 718 },
  10120: { name: 'zygarde-complete', base: 'zygarde', speciesId: 718 },
  10121: { name: 'gumshoos-totem', base: 'gumshoos', speciesId: 735 },
  10122: { name: 'vikavolt-totem', base: 'vikavolt', speciesId: 738 },
  10123: { name: 'oricorio-pom-pom', base: 'oricorio', speciesId: 741 },
  10124: { name: 'oricorio-pau', base: 'oricorio', speciesId: 741 },
  10125: { name: 'oricorio-sensu', base: 'oricorio', speciesId: 741 },
  10126: { name: 'lycanroc-midnight', base: 'lycanroc', speciesId: 745 },
  10127: { name: 'wishiwashi-school', base: 'wishiwashi', speciesId: 746 },
  10128: { name: 'lurantis-totem', base: 'lurantis', speciesId: 754 },
  10129: { name: 'salazzle-totem', base: 'salazzle', speciesId: 758 },
  10130: { name: 'minior-orange-meteor', base: 'minior', speciesId: 774 },
  10131: { name: 'minior-yellow-meteor', base: 'minior', speciesId: 774 },
  10132: { name: 'minior-green-meteor', base: 'minior', speciesId: 774 },
  10133: { name: 'minior-blue-meteor', base: 'minior', speciesId: 774 },
  10134: { name: 'minior-indigo-meteor', base: 'minior', speciesId: 774 },
  10135: { name: 'minior-violet-meteor', base: 'minior', speciesId: 774 },
  10136: { name: 'minior-red', base: 'minior', speciesId: 774 },
  10137: { name: 'minior-orange', base: 'minior', speciesId: 774 },
  10138: { name: 'minior-yellow', base: 'minior', speciesId: 774 },
  10139: { name: 'minior-green', base: 'minior', speciesId: 774 },
  10140: { name: 'minior-blue', base: 'minior', speciesId: 774 },
  10141: { name: 'minior-indigo', base: 'minior', speciesId: 774 },
  10142: { name: 'minior-violet', base: 'minior', speciesId: 774 },
  10143: { name: 'mimikyu-busted', base: 'mimikyu', speciesId: 778 },
  10144: { name: 'mimikyu-totem-disguised', base: 'mimikyu', speciesId: 778 },
  10145: { name: 'mimikyu-totem-busted', base: 'mimikyu', speciesId: 778 },
  10146: { name: 'kommo-o-totem', base: 'kommo', speciesId: 784 },
  10147: { name: 'magearna-original', base: 'magearna', speciesId: 801 },
  10148: { name: 'pikachu-partner-cap', base: 'pikachu', speciesId: 25 },
  10149: { name: 'marowak-totem', base: 'marowak', speciesId: 105 },
  10150: { name: 'ribombee-totem', base: 'ribombee', speciesId: 743 },
  10151: { name: 'rockruff-own-tempo', base: 'rockruff', speciesId: 744 },
  10152: { name: 'lycanroc-dusk', base: 'lycanroc', speciesId: 745 },
  10153: { name: 'araquanid-totem', base: 'araquanid', speciesId: 752 },
  10154: { name: 'togedemaru-totem', base: 'togedemaru', speciesId: 777 },
  10155: { name: 'necrozma-dusk', base: 'necrozma', speciesId: 800 },
  10156: { name: 'necrozma-dawn', base: 'necrozma', speciesId: 800 },
  10157: { name: 'necrozma-ultra', base: 'necrozma', speciesId: 800 },
  10158: { name: 'pikachu-starter', base: 'pikachu', speciesId: 25 },
  10159: { name: 'eevee-starter', base: 'eevee', speciesId: 133 },
  10160: { name: 'pikachu-world-cap', base: 'pikachu', speciesId: 25 },
  10161: { name: 'meowth-galar', base: 'meowth', speciesId: 52 },
  10162: { name: 'ponyta-galar', base: 'ponyta', speciesId: 77 },
  10163: { name: 'rapidash-galar', base: 'rapidash', speciesId: 78 },
  10164: { name: 'slowpoke-galar', base: 'slowpoke', speciesId: 79 },
  10165: { name: 'slowbro-galar', base: 'slowbro', speciesId: 80 },
  10166: { name: 'farfetchd-galar', base: 'farfetchd', speciesId: 83 },
  10167: { name: 'weezing-galar', base: 'weezing', speciesId: 110 },
  10168: { name: 'mr-mime-galar', base: 'mr-mime', speciesId: 122 },
  10169: { name: 'articuno-galar', base: 'articuno', speciesId: 144 },
  10170: { name: 'zapdos-galar', base: 'zapdos', speciesId: 145 },
  10171: { name: 'moltres-galar', base: 'moltres', speciesId: 146 },
  10172: { name: 'slowking-galar', base: 'slowking', speciesId: 199 },
  10173: { name: 'corsola-galar', base: 'corsola', speciesId: 222 },
  10174: { name: 'zigzagoon-galar', base: 'zigzagoon', speciesId: 263 },
  10175: { name: 'linoone-galar', base: 'linoone', speciesId: 264 },
  10176: { name: 'darumaka-galar', base: 'darumaka', speciesId: 554 },
  10177: { name: 'darmanitan-galar-standard', base: 'darmanitan', speciesId: 555 },
  10178: { name: 'darmanitan-galar-zen', base: 'darmanitan', speciesId: 555 },
  10179: { name: 'yamask-galar', base: 'yamask', speciesId: 562 },
  10180: { name: 'stunfisk-galar', base: 'stunfisk', speciesId: 618 },
  10181: { name: 'zygarde-10', base: 'zygarde', speciesId: 718 },
  10182: { name: 'cramorant-gulping', base: 'cramorant', speciesId: 845 },
  10183: { name: 'cramorant-gorging', base: 'cramorant', speciesId: 845 },
  10184: { name: 'toxtricity-low-key', base: 'toxtricity', speciesId: 849 },
  10185: { name: 'eiscue-noice', base: 'eiscue', speciesId: 875 },
  10186: { name: 'indeedee-female', base: 'indeedee', speciesId: 876 },
  10187: { name: 'morpeko-hangry', base: 'morpeko', speciesId: 877 },
  10188: { name: 'zacian-crowned', base: 'zacian', speciesId: 888 },
  10189: { name: 'zamazenta-crowned', base: 'zamazenta', speciesId: 889 },
  10190: { name: 'eternatus-eternamax', base: 'eternatus', speciesId: 890 },
  10191: { name: 'urshifu-rapid-strike', base: 'urshifu', speciesId: 892 },
  10192: { name: 'zarude-dada', base: 'zarude', speciesId: 893 },
  10193: { name: 'calyrex-ice', base: 'calyrex', speciesId: 898 },
  10194: { name: 'calyrex-shadow', base: 'calyrex', speciesId: 898 },
  10195: { name: 'venusaur-gmax', base: 'venusaur', speciesId: 3 },
  10196: { name: 'charizard-gmax', base: 'charizard', speciesId: 6 },
  10197: { name: 'blastoise-gmax', base: 'blastoise', speciesId: 9 },
  10198: { name: 'butterfree-gmax', base: 'butterfree', speciesId: 12 },
  10199: { name: 'pikachu-gmax', base: 'pikachu', speciesId: 25 },
  10200: { name: 'meowth-gmax', base: 'meowth', speciesId: 52 },
  10201: { name: 'machamp-gmax', base: 'machamp', speciesId: 68 },
  10202: { name: 'gengar-gmax', base: 'gengar', speciesId: 94 },
  10203: { name: 'kingler-gmax', base: 'kingler', speciesId: 99 },
  10204: { name: 'lapras-gmax', base: 'lapras', speciesId: 131 },
  10205: { name: 'eevee-gmax', base: 'eevee', speciesId: 133 },
  10206: { name: 'snorlax-gmax', base: 'snorlax', speciesId: 143 },
  10207: { name: 'garbodor-gmax', base: 'garbodor', speciesId: 569 },
  10208: { name: 'melmetal-gmax', base: 'melmetal', speciesId: 809 },
  10209: { name: 'rillaboom-gmax', base: 'rillaboom', speciesId: 812 },
  10210: { name: 'cinderace-gmax', base: 'cinderace', speciesId: 815 },
  10211: { name: 'inteleon-gmax', base: 'inteleon', speciesId: 818 },
  10212: { name: 'corviknight-gmax', base: 'corviknight', speciesId: 823 },
  10213: { name: 'orbeetle-gmax', base: 'orbeetle', speciesId: 826 },
  10214: { name: 'drednaw-gmax', base: 'drednaw', speciesId: 834 },
  10215: { name: 'coalossal-gmax', base: 'coalossal', speciesId: 839 },
  10216: { name: 'flapple-gmax', base: 'flapple', speciesId: 841 },
  10217: { name: 'appletun-gmax', base: 'appletun', speciesId: 842 },
  10218: { name: 'sandaconda-gmax', base: 'sandaconda', speciesId: 844 },
  10219: { name: 'toxtricity-amped-gmax', base: 'toxtricity', speciesId: 849 },
  10220: { name: 'centiskorch-gmax', base: 'centiskorch', speciesId: 851 },
  10221: { name: 'hatterene-gmax', base: 'hatterene', speciesId: 858 },
  10222: { name: 'grimmsnarl-gmax', base: 'grimmsnarl', speciesId: 861 },
  10223: { name: 'alcremie-gmax', base: 'alcremie', speciesId: 869 },
  10224: { name: 'copperajah-gmax', base: 'copperajah', speciesId: 879 },
  10225: { name: 'duraludon-gmax', base: 'duraludon', speciesId: 884 },
  10226: { name: 'urshifu-single-strike-gmax', base: 'urshifu', speciesId: 892 },
  10227: { name: 'urshifu-rapid-strike-gmax', base: 'urshifu', speciesId: 892 },
  10228: { name: 'toxtricity-low-key-gmax', base: 'toxtricity', speciesId: 849 },
  10229: { name: 'growlithe-hisui', base: 'growlithe', speciesId: 58 },
  10230: { name: 'arcanine-hisui', base: 'arcanine', speciesId: 59 },
  10231: { name: 'voltorb-hisui', base: 'voltorb', speciesId: 100 },
  10232: { name: 'electrode-hisui', base: 'electrode', speciesId: 101 },
  10233: { name: 'typhlosion-hisui', base: 'typhlosion', speciesId: 157 },
  10234: { name: 'qwilfish-hisui', base: 'qwilfish', speciesId: 211 },
  10235: { name: 'sneasel-hisui', base: 'sneasel', speciesId: 215 },
  10236: { name: 'samurott-hisui', base: 'samurott', speciesId: 503 },
  10237: { name: 'lilligant-hisui', base: 'lilligant', speciesId: 549 },
  10238: { name: 'zorua-hisui', base: 'zorua', speciesId: 570 },
  10239: { name: 'zoroark-hisui', base: 'zoroark', speciesId: 571 },
  10240: { name: 'braviary-hisui', base: 'braviary', speciesId: 628 },
  10241: { name: 'sliggoo-hisui', base: 'sliggoo', speciesId: 705 },
  10242: { name: 'goodra-hisui', base: 'goodra', speciesId: 706 },
  10243: { name: 'avalugg-hisui', base: 'avalugg', speciesId: 713 },
  10244: { name: 'decidueye-hisui', base: 'decidueye', speciesId: 724 },
  10245: { name: 'dialga-origin', base: 'dialga', speciesId: 483 },
  10246: { name: 'palkia-origin', base: 'palkia', speciesId: 484 },
  10247: { name: 'basculin-white-striped', base: 'basculin', speciesId: 550 },
  10248: { name: 'basculegion-female', base: 'basculegion', speciesId: 902 },
  10249: { name: 'enamorus-therian', base: 'enamorus', speciesId: 905 },
  10250: { name: 'tauros-paldea-combat-breed', base: 'tauros', speciesId: 128 },
  10251: { name: 'tauros-paldea-blaze-breed', base: 'tauros', speciesId: 128 },
  10252: { name: 'tauros-paldea-aqua-breed', base: 'tauros', speciesId: 128 },
  10253: { name: 'wooper-paldea', base: 'wooper', speciesId: 194 },
  10254: { name: 'oinkologne-female', base: 'oinkologne', speciesId: 916 },
  10255: { name: 'dudunsparce-three-segment', base: 'dudunsparce', speciesId: 982 },
  10256: { name: 'palafin-hero', base: 'palafin', speciesId: 964 },
  10257: { name: 'maushold-family-of-three', base: 'maushold', speciesId: 925 },
  10258: { name: 'tatsugiri-droopy', base: 'tatsugiri', speciesId: 978 },
  10259: { name: 'tatsugiri-stretchy', base: 'tatsugiri', speciesId: 978 },
  10260: { name: 'squawkabilly-blue-plumage', base: 'squawkabilly', speciesId: 931 },
  10261: { name: 'squawkabilly-yellow-plumage', base: 'squawkabilly', speciesId: 931 },
  10262: { name: 'squawkabilly-white-plumage', base: 'squawkabilly', speciesId: 931 },
  10263: { name: 'gimmighoul-roaming', base: 'gimmighoul', speciesId: 999 },
  10264: { name: 'koraidon-limited-build', base: 'koraidon', speciesId: 1007 },
  10265: { name: 'koraidon-sprinting-build', base: 'koraidon', speciesId: 1007 },
  10266: { name: 'koraidon-swimming-build', base: 'koraidon', speciesId: 1007 },
  10267: { name: 'koraidon-gliding-build', base: 'koraidon', speciesId: 1007 },
  10268: { name: 'miraidon-low-power-mode', base: 'miraidon', speciesId: 1008 },
  10269: { name: 'miraidon-drive-mode', base: 'miraidon', speciesId: 1008 },
  10270: { name: 'miraidon-aquatic-mode', base: 'miraidon', speciesId: 1008 },
  10271: { name: 'miraidon-glide-mode', base: 'miraidon', speciesId: 1008 },
  10272: { name: 'ursaluna-bloodmoon', base: 'ursaluna', speciesId: 901 },
  10273: { name: 'ogerpon-wellspring-mask', base: 'ogerpon', speciesId: 1017 },
  10274: { name: 'ogerpon-hearthflame-mask', base: 'ogerpon', speciesId: 1017 },
  10275: { name: 'ogerpon-cornerstone-mask', base: 'ogerpon', speciesId: 1017 },
  10276: { name: 'terapagos-terastal', base: 'terapagos', speciesId: 1024 },
  10277: { name: 'terapagos-stellar', base: 'terapagos', speciesId: 1024 },
  10278: { name: 'clefable-mega', base: 'clefable', speciesId: 36 },
  10279: { name: 'victreebel-mega', base: 'victreebel', speciesId: 71 },
  10280: { name: 'starmie-mega', base: 'starmie', speciesId: 121 },
  10281: { name: 'dragonite-mega', base: 'dragonite', speciesId: 149 },
  10282: { name: 'meganium-mega', base: 'meganium', speciesId: 154 },
  10283: { name: 'feraligatr-mega', base: 'feraligatr', speciesId: 160 },
  10284: { name: 'skarmory-mega', base: 'skarmory', speciesId: 227 },
  10285: { name: 'froslass-mega', base: 'froslass', speciesId: 478 },
  10286: { name: 'emboar-mega', base: 'emboar', speciesId: 500 },
  10287: { name: 'excadrill-mega', base: 'excadrill', speciesId: 530 },
  10288: { name: 'scolipede-mega', base: 'scolipede', speciesId: 545 },
  10289: { name: 'scrafty-mega', base: 'scrafty', speciesId: 560 },
  10290: { name: 'eelektross-mega', base: 'eelektross', speciesId: 604 },
  10291: { name: 'chandelure-mega', base: 'chandelure', speciesId: 609 },
  10292: { name: 'chesnaught-mega', base: 'chesnaught', speciesId: 652 },
  10293: { name: 'delphox-mega', base: 'delphox', speciesId: 655 },
  10294: { name: 'greninja-mega', base: 'greninja', speciesId: 658 },
  10295: { name: 'pyroar-mega', base: 'pyroar', speciesId: 668 },
  10296: { name: 'floette-mega', base: 'floette', speciesId: 670 },
  10297: { name: 'malamar-mega', base: 'malamar', speciesId: 687 },
  10298: { name: 'barbaracle-mega', base: 'barbaracle', speciesId: 689 },
  10299: { name: 'dragalge-mega', base: 'dragalge', speciesId: 691 },
  10300: { name: 'hawlucha-mega', base: 'hawlucha', speciesId: 701 },
  10301: { name: 'zygarde-mega', base: 'zygarde', speciesId: 718 },
  10302: { name: 'drampa-mega', base: 'drampa', speciesId: 780 },
  10303: { name: 'falinks-mega', base: 'falinks', speciesId: 870 },
  10304: { name: 'raichu-mega-x', base: 'raichu', speciesId: 26 },
  10305: { name: 'raichu-mega-y', base: 'raichu', speciesId: 26 },
  10306: { name: 'chimecho-mega', base: 'chimecho', speciesId: 358 },
  10307: { name: 'absol-mega-z', base: 'absol', speciesId: 359 },
  10308: { name: 'staraptor-mega', base: 'staraptor', speciesId: 398 },
  10309: { name: 'garchomp-mega-z', base: 'garchomp', speciesId: 445 },
  10310: { name: 'lucario-mega-z', base: 'lucario', speciesId: 448 },
  10311: { name: 'heatran-mega', base: 'heatran', speciesId: 485 },
  10312: { name: 'darkrai-mega', base: 'darkrai', speciesId: 491 },
  10313: { name: 'golurk-mega', base: 'golurk', speciesId: 623 },
  10314: { name: 'meowstic-male-mega', base: 'meowstic', speciesId: 678 },
  10315: { name: 'crabominable-mega', base: 'crabominable', speciesId: 740 },
  10316: { name: 'golisopod-mega', base: 'golisopod', speciesId: 768 },
  10317: { name: 'magearna-mega', base: 'magearna', speciesId: 801 },
  10318: { name: 'magearna-original-mega', base: 'magearna', speciesId: 801 },
  10319: { name: 'zeraora-mega', base: 'zeraora', speciesId: 807 },
  10320: { name: 'scovillain-mega', base: 'scovillain', speciesId: 952 },
  10321: { name: 'glimmora-mega', base: 'glimmora', speciesId: 970 },
  10322: { name: 'tatsugiri-curly-mega', base: 'tatsugiri', speciesId: 978 },
  10323: { name: 'tatsugiri-droopy-mega', base: 'tatsugiri', speciesId: 978 },
  10324: { name: 'tatsugiri-stretchy-mega', base: 'tatsugiri', speciesId: 978 },
  10325: { name: 'baxcalibur-mega', base: 'baxcalibur', speciesId: 998 },
  10326: { name: 'meowstic-female-mega', base: 'meowstic', speciesId: 678 }
};

const pokeMemoryCache = new Map();
const speciesMemoryCache = new Map();
let officialPokemonNameIndexPromise = null;

// A PokeAPI armazena o Deoxys base como "deoxys-normal". O jogador, porém,
// naturalmente procura por "deoxys" (ou escreve as formas em português).
// Resolver antes da consulta evita que o índice local escolha uma forma aleatória
// por prefixo e também funciona quando a consulta remota estiver indisponível.
const POKEMON_LOOKUP_ALIASES = new Map([
  ['deoxys', '386'],
  ['deoxys-normal', '386'],
  ['deoxys ataque', 'deoxys-attack'],
  ['deoxys-ataque', 'deoxys-attack'],
  ['deoxys defesa', 'deoxys-defense'],
  ['deoxys-defesa', 'deoxys-defense'],
  ['deoxys velocidade', 'deoxys-speed'],
  ['deoxys-velocidade', 'deoxys-speed']
]);

function normalizePokemonLookupName(value) {
  return String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[_\s]+/g, '-')
    .replace(/[^a-z0-9-]/g, '');
}

function levenshteinDistance(left, right) {
  const previous = Array.from({ length: right.length + 1 }, (_, index) => index);
  for (let row = 1; row <= left.length; row++) {
    let diagonal = previous[0];
    previous[0] = row;
    for (let column = 1; column <= right.length; column++) {
      const above = previous[column];
      previous[column] = Math.min(
        previous[column] + 1,
        previous[column - 1] + 1,
        diagonal + (left[row - 1] === right[column - 1] ? 0 : 1)
      );
      diagonal = above;
    }
  }
  return previous[right.length];
}

/**
 * A lista oficial é usada somente se a base local não estiver presente e a
 * consulta exata falhar. Ela permite corrigir erros pequenos de digitação,
 * sem transformar qualquer nome desconhecido em Pikachu.
 */
async function findOfficialPokemonName(query) {
  const normalizedQuery = normalizePokemonLookupName(query);
  if (!normalizedQuery || normalizedQuery.length < 3) return null;

  if (!officialPokemonNameIndexPromise) {
    officialPokemonNameIndexPromise = fetch('https://pokeapi.co/api/v2/pokemon?limit=2000', {
      signal: AbortSignal.timeout(8000),
      headers: { accept: 'application/json' }
    })
      .then(async response => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const payload = await response.json();
        return Array.isArray(payload.results) ? payload.results.map(entry => entry.name) : [];
      })
      .catch(error => {
        console.warn(`[PokeAPI] Índice oficial indisponível: ${error.message}`);
        officialPokemonNameIndexPromise = null;
        return [];
      });
  }

  const names = await officialPokemonNameIndexPromise;
  let bestName = null;
  let bestScore = -Infinity;

  for (const name of names) {
    const normalizedName = normalizePokemonLookupName(name);
    if (normalizedName === normalizedQuery) return name;

    const maxLength = Math.max(normalizedQuery.length, normalizedName.length);
    let score = 1 - (levenshteinDistance(normalizedQuery, normalizedName) / maxLength);
    if (normalizedName.startsWith(normalizedQuery) || normalizedQuery.startsWith(normalizedName)) score += 0.16;
    else if (normalizedName.includes(normalizedQuery) || normalizedQuery.includes(normalizedName)) score += 0.08;

    if (score > bestScore) {
      bestName = name;
      bestScore = score;
    }
  }

  // Abaixo desse limite, sugerir/retornar um Pokémon seria um palpite ruim.
  return bestScore >= 0.72 ? bestName : null;
}

/**
 * Última rede de segurança quando a cópia offline ainda não foi restaurada.
 * O servidor continua preferindo SQLite/R2; esta consulta impede que um nome
 * válido seja convertido silenciosamente no fallback histórico (Pikachu/25).
 */
async function fetchOfficialPokemon(idOrName) {
  const normalized = normalizePokemonLookupName(idOrName);
  if (!/^[a-z0-9-]+$/.test(normalized)) return null;

  try {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(normalized)}`, {
      signal: AbortSignal.timeout(6000),
      headers: { accept: 'application/json' }
    });
    if (!response.ok) return null;
    return await response.json();
  } catch (error) {
    console.warn(`[PokeAPI] Fallback remoto indisponível para "${normalized}": ${error.message}`);
    return null;
  }
}

/**
 * Busca dados completos de um Pokémon pelo ID ou nome
 */
async function getPokemon(idOrName) {
  const requestedKey = String(idOrName).toLowerCase().trim();
  const cleanKey = POKEMON_LOOKUP_ALIASES.get(requestedKey) || requestedKey;
  if (pokeMemoryCache.has(cleanKey)) {
    return pokeMemoryCache.get(cleanKey);
  }

  const numId = parseInt(cleanKey);

  let result = null;

  // 1. Tenta buscar no banco de dados local (dadospokeapi) em PRIMEIRO lugar!
  try {
    const local = localPokeApi.getPokemon(cleanKey);
    if (local && (isNaN(numId) || local.id === numId)) {
      result = {
        id: local.id,
        name: local.name,
        height: local.height,
        weight: local.weight,
        base_experience: local.baseExperience,
        types: local.types.map(t => typeof t === 'string' ? { type: { name: t } } : t),
        stats: Array.isArray(local.stats)
          ? local.stats.map(s => typeof s.stat === 'object' ? s : { base_stat: s.base_stat || s.value || 50, stat: { name: s.name || s.stat } })
          : Object.entries(local.stats || {}).map(([name, value]) => ({ base_stat: value, stat: { name } })),
        abilities: local.abilities || [],
        moves: local.moves || [],
        isFuzzyMatch: Boolean(local.isFuzzyMatch),
        originalQuery: local.originalQuery || null
      };
    }
    if (result) {
      if (pokeMemoryCache.size > 2000) pokeMemoryCache.clear();
      pokeMemoryCache.set(cleanKey, result);
      return result;
    }
  } catch (e) {
    console.error('[PokeAPI Local] Erro ao carregar Pokémon:', e.message);
  }

  // 2. Fallback para ID de forma especial (ex: 10020 -> thundurus-therian) caso não esteja no SQLite local
  if (!isNaN(numId) && numId >= 10000 && SPECIAL_FORM_MAP[numId]) {
    const formInfo = SPECIAL_FORM_MAP[numId];
    const basePoke = await getPokemon(formInfo.speciesId || formInfo.base);
    if (basePoke) {
      const formResult = {
        ...basePoke,
        id: numId,
        name: formInfo.name
      };
      if (pokeMemoryCache.size > 2000) pokeMemoryCache.clear();
      pokeMemoryCache.set(cleanKey, formResult);
      return formResult;
    }
  }

  // 3. Fallback para nome de forma especial caso não esteja no SQLite local
  if (isNaN(cleanKey)) {
    const normKey = cleanKey.replace(/\s+/g, '-');
    const matchedFormId = Object.keys(SPECIAL_FORM_MAP).find(id => {
      const fn = SPECIAL_FORM_MAP[id].name.toLowerCase();
      return fn === cleanKey || fn === normKey;
    });

    if (matchedFormId) {
      const fId = parseInt(matchedFormId);
      const formInfo = SPECIAL_FORM_MAP[fId];
      const basePoke = await getPokemon(formInfo.speciesId || formInfo.base);
      if (basePoke) {
        const formResult = {
          ...basePoke,
          id: fId,
          name: formInfo.name
        };
        if (pokeMemoryCache.size > 2000) pokeMemoryCache.clear();
        pokeMemoryCache.set(cleanKey, formResult);
        return formResult;
      }
    }
  }

  // 4. Se é um nome com hífen de forma (ex: "charmander-mega")
  if (cleanKey.includes('-')) {
    const baseName = cleanKey.split('-')[0];
    const basePoke = await getPokemon(baseName);
    if (basePoke && !basePoke.name.startsWith('pokemon-')) {
      const foundEntry = Object.entries(SPECIAL_FORM_MAP).find(([_, info]) => info.name === cleanKey);
      const formId = foundEntry ? parseInt(foundEntry[0]) : basePoke.id;
      const formResult = {
        ...basePoke,
        id: formId,
        name: cleanKey
      };
      if (pokeMemoryCache.size > 2000) pokeMemoryCache.clear();
      pokeMemoryCache.set(cleanKey, formResult);
      return formResult;
    }
  }

  // 5. Se a base offline foi perdida/está sendo restaurada, busca a fonte
  // oficial antes de usar qualquer dado sintético. Isto é especialmente
  // importante para comandos administrativos como `spawnpoke mewtwo 100`.
  const officialResult = await fetchOfficialPokemon(cleanKey);
  if (officialResult) {
    if (pokeMemoryCache.size > 2000) pokeMemoryCache.clear();
    pokeMemoryCache.set(cleanKey, officialResult);
    return officialResult;
  }

  // 6. Quando a busca exata falha, consulta o índice oficial por um nome
  // parecido (ex.: "regigas" -> "regigigas") e só então carrega o registro.
  if (isNaN(numId)) {
    const matchedName = await findOfficialPokemonName(cleanKey);
    if (matchedName) {
      const matchedResult = await fetchOfficialPokemon(matchedName);
      if (matchedResult) {
        const resolvedResult = {
          ...matchedResult,
          isFuzzyMatch: true,
          originalQuery: String(idOrName)
        };
        if (pokeMemoryCache.size > 2000) pokeMemoryCache.clear();
        pokeMemoryCache.set(cleanKey, resolvedResult);
        return resolvedResult;
      }
    }

    // Não existe correspondência verificável: devolvemos null para o comando
    // informar que não encontrou, em vez de mostrar um Pikachu com outro nome.
    return null;
  }

  // 7. IDs numéricos desconhecidos preservam o fallback histórico de dados.
  const id = numId;
  const fallbackName = `pokemon-${id}`;
  const fallbackResult = {
    id,
    name: fallbackName,
    height: 4,
    weight: 60,
    base_experience: 100,
    types: [{ type: { name: 'normal' } }],
    stats: [
      { base_stat: 45, stat: { name: 'hp' } },
      { base_stat: 49, stat: { name: 'attack' } },
      { base_stat: 49, stat: { name: 'defense' } },
      { base_stat: 65, stat: { name: 'special-attack' } },
      { base_stat: 65, stat: { name: 'special-defense' } },
      { base_stat: 45, stat: { name: 'speed' } }
    ],
    abilities: []
  };
  if (pokeMemoryCache.size > 2000) pokeMemoryCache.clear();
  pokeMemoryCache.set(cleanKey, fallbackResult);
  return fallbackResult;
}

/**
 * Busca espécie de um Pokémon (para lore, habitat, evolução, etc.)
 */
async function getPokemonSpecies(idOrName) {
  const cleanKey = String(idOrName).toLowerCase().trim();
  if (speciesMemoryCache.has(cleanKey)) {
    return speciesMemoryCache.get(cleanKey);
  }
  try {
    const numId = parseInt(cleanKey);
    let target = cleanKey;
    if (!isNaN(numId) && SPECIAL_FORM_MAP[numId]) {
      target = SPECIAL_FORM_MAP[numId].base || SPECIAL_FORM_MAP[numId].speciesId;
    } else if (cleanKey.includes('-')) {
      target = cleanKey.split('-')[0];
    }
    const local = localPokeApi.getSpecies(target);
    if (local) {
      if (speciesMemoryCache.size > 2000) speciesMemoryCache.clear();
      speciesMemoryCache.set(cleanKey, local);
      return local;
    }
  } catch (e) {}
  const fallbackSpec = { id: parseInt(idOrName) || 1, name: 'species', flavorText: '' };
  speciesMemoryCache.set(cleanKey, fallbackSpec);
  return fallbackSpec;
}

/**
 * Busca cadeia evolutiva
 */
async function getEvolutionChain(urlOrId) {
  try {
    const id = typeof urlOrId === 'number' ? urlOrId : String(urlOrId).split('/').filter(Boolean).pop();
    const local = localPokeApi.getEvolutionChain(id);
    if (local) return local;
  } catch (e) {}
  return null;
}

const KNOWN_MOVES = {
  // Fire
  'ember': { type: 'fire', power: 40, category: 'special', accuracy: 100 },
  'flamethrower': { type: 'fire', power: 90, category: 'special', accuracy: 100 },
  'fire-blast': { type: 'fire', power: 110, category: 'special', accuracy: 85 },
  'fire-punch': { type: 'fire', power: 75, category: 'physical', accuracy: 100 },
  'fire-spin': { type: 'fire', power: 35, category: 'special', accuracy: 85 },
  'flare-blitz': { type: 'fire', power: 120, category: 'physical', accuracy: 100 },
  'overheat': { type: 'fire', power: 130, category: 'special', accuracy: 90 },
  'flame-charge': { type: 'fire', power: 50, category: 'physical', accuracy: 100 },
  'blaze-kick': { type: 'fire', power: 85, category: 'physical', accuracy: 90 },
  'heat-wave': { type: 'fire', power: 95, category: 'special', accuracy: 90 },
  'lava-plume': { type: 'fire', power: 80, category: 'special', accuracy: 100 },
  'erupt': { type: 'fire', power: 150, category: 'special', accuracy: 100 },
  'eruption': { type: 'fire', power: 150, category: 'special', accuracy: 100 },
  'sacred-fire': { type: 'fire', power: 100, category: 'physical', accuracy: 95 },
  'pyro-ball': { type: 'fire', power: 120, category: 'physical', accuracy: 90 },
  'bitter-blade': { type: 'fire', power: 90, category: 'physical', accuracy: 100 },
  'armor-cannon': { type: 'fire', power: 120, category: 'special', accuracy: 100 },

  // Water
  'water-gun': { type: 'water', power: 40, category: 'special', accuracy: 100 },
  'hydro-pump': { type: 'water', power: 110, category: 'special', accuracy: 80 },
  'surf': { type: 'water', power: 90, category: 'special', accuracy: 100 },
  'water-pulse': { type: 'water', power: 60, category: 'special', accuracy: 100 },
  'waterfall': { type: 'water', power: 80, category: 'physical', accuracy: 100 },
  'aqua-tail': { type: 'water', power: 90, category: 'physical', accuracy: 90 },
  'bubble': { type: 'water', power: 40, category: 'special', accuracy: 100 },
  'bubble-beam': { type: 'water', power: 65, category: 'special', accuracy: 100 },
  'liquidation': { type: 'water', power: 85, category: 'physical', accuracy: 100 },
  'scald': { type: 'water', power: 80, category: 'special', accuracy: 100 },
  'aqua-jet': { type: 'water', power: 40, category: 'physical', accuracy: 100 },
  'origin-pulse': { type: 'water', power: 110, category: 'special', accuracy: 85 },
  'fishious-rend': { type: 'water', power: 85, category: 'physical', accuracy: 100 },
  'flip-turn': { type: 'water', power: 60, category: 'physical', accuracy: 100 },
  'wave-crash': { type: 'water', power: 120, category: 'physical', accuracy: 100 },
  'muddy-water': { type: 'water', power: 90, category: 'special', accuracy: 85 },

  // Electric
  'thunder-shock': { type: 'electric', power: 40, category: 'special', accuracy: 100 },
  'thunderbolt': { type: 'electric', power: 90, category: 'special', accuracy: 100 },
  'thunder': { type: 'electric', power: 110, category: 'special', accuracy: 70 },
  'thunder-punch': { type: 'electric', power: 75, category: 'physical', accuracy: 100 },
  'spark': { type: 'electric', power: 65, category: 'physical', accuracy: 100 },
  'wild-charge': { type: 'electric', power: 90, category: 'physical', accuracy: 100 },
  'volt-tackle': { type: 'electric', power: 120, category: 'physical', accuracy: 100 },
  'discharge': { type: 'electric', power: 80, category: 'special', accuracy: 100 },
  'electro-ball': { type: 'electric', power: 80, category: 'special', accuracy: 100 },
  'volt-switch': { type: 'electric', power: 70, category: 'special', accuracy: 100 },
  'nuzzle': { type: 'electric', power: 20, category: 'physical', accuracy: 100 },
  'overdrive': { type: 'electric', power: 80, category: 'special', accuracy: 100 },
  'bolt-strike': { type: 'electric', power: 130, category: 'physical', accuracy: 85 },

  // Grass
  'vine-whip': { type: 'grass', power: 45, category: 'physical', accuracy: 100 },
  'razor-leaf': { type: 'grass', power: 55, category: 'physical', accuracy: 95 },
  'solar-beam': { type: 'grass', power: 120, category: 'special', accuracy: 100 },
  'energy-ball': { type: 'grass', power: 90, category: 'special', accuracy: 100 },
  'seed-bomb': { type: 'grass', power: 80, category: 'physical', accuracy: 100 },
  'giga-drain': { type: 'grass', power: 75, category: 'special', accuracy: 100 },
  'leaf-storm': { type: 'grass', power: 130, category: 'special', accuracy: 90 },
  'leaf-blade': { type: 'grass', power: 90, category: 'physical', accuracy: 100 },
  'petal-dance': { type: 'grass', power: 120, category: 'special', accuracy: 100 },
  'wood-hammer': { type: 'grass', power: 120, category: 'physical', accuracy: 100 },
  'horn-leech': { type: 'grass', power: 75, category: 'physical', accuracy: 100 },
  'grassy-glide': { type: 'grass', power: 60, category: 'physical', accuracy: 100 },
  'flower-trick': { type: 'grass', power: 70, category: 'physical', accuracy: 100 },
  'trailblaze': { type: 'grass', power: 50, category: 'physical', accuracy: 100 },

  // Ice
  'ice-beam': { type: 'ice', power: 90, category: 'special', accuracy: 100 },
  'blizzard': { type: 'ice', power: 110, category: 'special', accuracy: 70 },
  'ice-punch': { type: 'ice', power: 75, category: 'physical', accuracy: 100 },
  'ice-shard': { type: 'ice', power: 40, category: 'physical', accuracy: 100 },
  'icicle-crash': { type: 'ice', power: 85, category: 'physical', accuracy: 90 },
  'powder-snow': { type: 'ice', power: 40, category: 'special', accuracy: 100 },
  'aurora-beam': { type: 'ice', power: 65, category: 'special', accuracy: 100 },
  'freeze-dry': { type: 'ice', power: 70, category: 'special', accuracy: 100 },
  'icicle-spear': { type: 'ice', power: 25, category: 'physical', accuracy: 100 },
  'triple-axel': { type: 'ice', power: 120, category: 'physical', accuracy: 90 },
  'glacial-lance': { type: 'ice', power: 130, category: 'physical', accuracy: 100 },
  'ice-spinner': { type: 'ice', power: 80, category: 'physical', accuracy: 100 },

  // Fighting
  'karate-chop': { type: 'fighting', power: 50, category: 'physical', accuracy: 100 },
  'close-combat': { type: 'fighting', power: 120, category: 'physical', accuracy: 100 },
  'aura-sphere': { type: 'fighting', power: 80, category: 'special', accuracy: 100 },
  'brick-break': { type: 'fighting', power: 75, category: 'physical', accuracy: 100 },
  'mach-punch': { type: 'fighting', power: 40, category: 'physical', accuracy: 100 },
  'drain-punch': { type: 'fighting', power: 75, category: 'physical', accuracy: 100 },
  'superpower': { type: 'fighting', power: 120, category: 'physical', accuracy: 100 },
  'focus-blast': { type: 'fighting', power: 120, category: 'special', accuracy: 70 },
  'high-jump-kick': { type: 'fighting', power: 130, category: 'physical', accuracy: 90 },
  'hammer-arm': { type: 'fighting', power: 100, category: 'physical', accuracy: 90 },
  'body-press': { type: 'fighting', power: 80, category: 'physical', accuracy: 100 },
  'collision-course': { type: 'fighting', power: 100, category: 'physical', accuracy: 100 },
  'sacred-sword': { type: 'fighting', power: 90, category: 'physical', accuracy: 100 },
  'vacuum-wave': { type: 'fighting', power: 40, category: 'special', accuracy: 100 },
  'cross-chop': { type: 'fighting', power: 100, category: 'physical', accuracy: 80 },

  // Poison
  'sludge-bomb': { type: 'poison', power: 90, category: 'special', accuracy: 100 },
  'poison-jab': { type: 'poison', power: 80, category: 'physical', accuracy: 100 },
  'gunk-shot': { type: 'poison', power: 120, category: 'physical', accuracy: 80 },
  'sludge-wave': { type: 'poison', power: 95, category: 'special', accuracy: 100 },
  'acid': { type: 'poison', power: 40, category: 'special', accuracy: 100 },
  'poison-sting': { type: 'poison', power: 15, category: 'physical', accuracy: 100 },
  'venoshock': { type: 'poison', power: 65, category: 'special', accuracy: 100 },
  'cross-poison': { type: 'poison', power: 70, category: 'physical', accuracy: 100 },
  'poison-tail': { type: 'poison', power: 50, category: 'physical', accuracy: 100 },
  'mortal-spin': { type: 'poison', power: 30, category: 'physical', accuracy: 100 },

  // Ground
  'earthquake': { type: 'ground', power: 100, category: 'physical', accuracy: 100 },
  'earth-power': { type: 'ground', power: 90, category: 'special', accuracy: 100 },
  'bulldoze': { type: 'ground', power: 60, category: 'physical', accuracy: 100 },
  'mud-slap': { type: 'ground', power: 20, category: 'special', accuracy: 100 },
  'dig': { type: 'ground', power: 80, category: 'physical', accuracy: 100 },
  'drill-run': { type: 'ground', power: 80, category: 'physical', accuracy: 95 },
  'scorching-sands': { type: 'ground', power: 70, category: 'special', accuracy: 100 },
  'precipice-blades': { type: 'ground', power: 120, category: 'physical', accuracy: 85 },
  'high-horsepower': { type: 'ground', power: 95, category: 'physical', accuracy: 95 },
  'headlong-rush': { type: 'ground', power: 120, category: 'physical', accuracy: 100 },

  // Flying
  'air-slash': { type: 'flying', power: 75, category: 'special', accuracy: 95 },
  'brave-bird': { type: 'flying', power: 120, category: 'physical', accuracy: 100 },
  'fly': { type: 'flying', power: 90, category: 'physical', accuracy: 95 },
  'hurricane': { type: 'flying', power: 110, category: 'special', accuracy: 70 },
  'wing-attack': { type: 'flying', power: 60, category: 'physical', accuracy: 100 },
  'aerial-ace': { type: 'flying', power: 60, category: 'physical', accuracy: 100 },
  'gust': { type: 'flying', power: 40, category: 'special', accuracy: 100 },
  'acrobatics': { type: 'flying', power: 55, category: 'physical', accuracy: 100 },
  'dragon-ascent': { type: 'flying', power: 120, category: 'physical', accuracy: 100 },
  'dual-wingbeat': { type: 'flying', power: 80, category: 'physical', accuracy: 90 },

  // Psychic
  'psychic': { type: 'psychic', power: 90, category: 'special', accuracy: 100 },
  'psyshock': { type: 'psychic', power: 80, category: 'special', accuracy: 100 },
  'confusion': { type: 'psychic', power: 50, category: 'special', accuracy: 100 },
  'psybeam': { type: 'psychic', power: 65, category: 'special', accuracy: 100 },
  'future-sight': { type: 'psychic', power: 120, category: 'special', accuracy: 100 },
  'zen-headbutt': { type: 'psychic', power: 80, category: 'physical', accuracy: 90 },
  'psystrike': { type: 'psychic', power: 100, category: 'special', accuracy: 100 },
  'extrasensory': { type: 'psychic', power: 80, category: 'special', accuracy: 100 },
  'stored-power': { type: 'psychic', power: 20, category: 'special', accuracy: 100 },
  'psycho-cut': { type: 'psychic', power: 70, category: 'physical', accuracy: 100 },
  'expanding-force': { type: 'psychic', power: 80, category: 'special', accuracy: 100 },

  // Bug
  'bug-buzz': { type: 'bug', power: 90, category: 'special', accuracy: 100 },
  'x-scissor': { type: 'bug', power: 80, category: 'physical', accuracy: 100 },
  'megahorn': { type: 'bug', power: 120, category: 'physical', accuracy: 85 },
  'signal-beam': { type: 'bug', power: 75, category: 'special', accuracy: 100 },
  'leech-life': { type: 'bug', power: 80, category: 'physical', accuracy: 100 },
  'first-impression': { type: 'bug', power: 90, category: 'physical', accuracy: 100 },
  'lunge': { type: 'bug', power: 80, category: 'physical', accuracy: 100 },
  'u-turn': { type: 'bug', power: 70, category: 'physical', accuracy: 100 },
  'uturn': { type: 'bug', power: 70, category: 'physical', accuracy: 100 },
  'pollen-puff': { type: 'bug', power: 90, category: 'special', accuracy: 100 },

  // Rock
  'rock-slide': { type: 'rock', power: 75, category: 'physical', accuracy: 90 },
  'stone-edge': { type: 'rock', power: 100, category: 'physical', accuracy: 80 },
  'rock-throw': { type: 'rock', power: 50, category: 'physical', accuracy: 90 },
  'power-gem': { type: 'rock', power: 80, category: 'special', accuracy: 100 },
  'ancient-power': { type: 'rock', power: 60, category: 'special', accuracy: 100 },
  'head-smash': { type: 'rock', power: 150, category: 'physical', accuracy: 80 },
  'rock-blast': { type: 'rock', power: 25, category: 'physical', accuracy: 90 },
  'meteor-beam': { type: 'rock', power: 120, category: 'special', accuracy: 90 },
  'accelerock': { type: 'rock', power: 40, category: 'physical', accuracy: 100 },
  'salt-cure': { type: 'rock', power: 50, category: 'physical', accuracy: 100 },

  // Ghost
  'shadow-ball': { type: 'ghost', power: 80, category: 'special', accuracy: 100 },
  'shadow-claw': { type: 'ghost', power: 70, category: 'physical', accuracy: 100 },
  'shadow-sneak': { type: 'ghost', power: 40, category: 'physical', accuracy: 100 },
  'hex': { type: 'ghost', power: 65, category: 'special', accuracy: 100 },
  'phantom-force': { type: 'ghost', power: 90, category: 'physical', accuracy: 100 },
  'spirit-shackle': { type: 'ghost', power: 80, category: 'physical', accuracy: 100 },
  'astral-barrage': { type: 'ghost', power: 120, category: 'special', accuracy: 100 },
  'poltergeist': { type: 'ghost', power: 110, category: 'physical', accuracy: 90 },
  'shadow-bone': { type: 'ghost', power: 85, category: 'physical', accuracy: 100 },
  'astonish': { type: 'ghost', power: 30, category: 'physical', accuracy: 100 },

  // Dragon
  'dragon-claw': { type: 'dragon', power: 80, category: 'physical', accuracy: 100 },
  'dragon-pulse': { type: 'dragon', power: 85, category: 'special', accuracy: 100 },
  'outrage': { type: 'dragon', power: 120, category: 'physical', accuracy: 100 },
  'draco-meteor': { type: 'dragon', power: 130, category: 'special', accuracy: 90 },
  'scale-shot': { type: 'dragon', power: 25, category: 'physical', accuracy: 90 },
  'dragon-energy': { type: 'dragon', power: 150, category: 'special', accuracy: 100 },
  'glaive-rush': { type: 'dragon', power: 120, category: 'physical', accuracy: 100 },
  'breaking-swipe': { type: 'dragon', power: 60, category: 'physical', accuracy: 100 },

  // Dark
  'crunch': { type: 'dark', power: 80, category: 'physical', accuracy: 100 },
  'dark-pulse': { type: 'dark', power: 80, category: 'special', accuracy: 100 },
  'bite': { type: 'dark', power: 60, category: 'physical', accuracy: 100 },
  'foul-play': { type: 'dark', power: 95, category: 'physical', accuracy: 100 },
  'night-slash': { type: 'dark', power: 70, category: 'physical', accuracy: 100 },
  'sucker-punch': { type: 'dark', power: 70, category: 'physical', accuracy: 100 },
  'knock-off': { type: 'dark', power: 65, category: 'physical', accuracy: 100 },
  'darkest-lariat': { type: 'dark', power: 85, category: 'physical', accuracy: 100 },
  'wicked-blow': { type: 'dark', power: 80, category: 'physical', accuracy: 100 },
  'dark-void': { type: 'dark', power: 0, category: 'status', accuracy: 50 },
  'throat-chop': { type: 'dark', power: 80, category: 'physical', accuracy: 100 },

  // Steel
  'iron-head': { type: 'steel', power: 80, category: 'physical', accuracy: 100 },
  'flash-cannon': { type: 'steel', power: 80, category: 'special', accuracy: 100 },
  'steel-wing': { type: 'steel', power: 70, category: 'physical', accuracy: 90 },
  'meteor-mash': { type: 'steel', power: 90, category: 'physical', accuracy: 90 },
  'behemoth-blade': { type: 'steel', power: 100, category: 'physical', accuracy: 100 },
  'behemoth-bash': { type: 'steel', power: 100, category: 'physical', accuracy: 100 },
  'sunsteel-strike': { type: 'steel', power: 100, category: 'physical', accuracy: 100 },
  'gigaton-hammer': { type: 'steel', power: 160, category: 'physical', accuracy: 100 },
  'make-it-rain': { type: 'steel', power: 120, category: 'special', accuracy: 100 },
  'smart-strike': { type: 'steel', power: 70, category: 'physical', accuracy: 100 },
  'heavy-slam': { type: 'steel', power: 80, category: 'physical', accuracy: 100 },

  // Fairy
  'moonblast': { type: 'fairy', power: 95, category: 'special', accuracy: 100 },
  'dazzling-gleam': { type: 'fairy', power: 80, category: 'special', accuracy: 100 },
  'play-rough': { type: 'fairy', power: 90, category: 'physical', accuracy: 90 },
  'spirit-break': { type: 'fairy', power: 75, category: 'physical', accuracy: 100 },
  'disarming-voice': { type: 'fairy', power: 40, category: 'special', accuracy: 100 },
  'draining-kiss': { type: 'fairy', power: 50, category: 'special', accuracy: 100 },
  'strange-steam': { type: 'fairy', power: 90, category: 'special', accuracy: 95 },

  // Normal
  'tackle': { type: 'normal', power: 40, category: 'physical', accuracy: 100 },
  'scratch': { type: 'normal', power: 40, category: 'physical', accuracy: 100 },
  'pound': { type: 'normal', power: 40, category: 'physical', accuracy: 100 },
  'quick-attack': { type: 'normal', power: 40, category: 'physical', accuracy: 100 },
  'body-slam': { type: 'normal', power: 85, category: 'physical', accuracy: 100 },
  'hyper-beam': { type: 'normal', power: 150, category: 'special', accuracy: 90 },
  'double-edge': { type: 'normal', power: 120, category: 'physical', accuracy: 100 },
  'take-down': { type: 'normal', power: 90, category: 'physical', accuracy: 85 },
  'slash': { type: 'normal', power: 70, category: 'physical', accuracy: 100 },
  'headbutt': { type: 'normal', power: 70, category: 'physical', accuracy: 100 },
  'swift': { type: 'normal', power: 60, category: 'special', accuracy: 100 },
  'extreme-speed': { type: 'normal', power: 80, category: 'physical', accuracy: 100 },
  'giga-impact': { type: 'normal', power: 150, category: 'physical', accuracy: 90 },
  'tri-attack': { type: 'normal', power: 80, category: 'special', accuracy: 100 },
  'facade': { type: 'normal', power: 70, category: 'physical', accuracy: 100 },
  'hyper-voice': { type: 'normal', power: 90, category: 'special', accuracy: 100 }
};

/**
 * Busca dados de um move (com dicionário offline e inferência dinâmica refinada)
 */
async function getMove(idOrName) {
  const key = normalizeMoveKey(idOrName);

  // Golpes de status/cura/estágio têm tabela própria: nunca podem virar dano.
  const statusMove = buildStatusMoveData(key);
  if (statusMove) return statusMove;

  if (KNOWN_MOVES[key]) {
    const k = KNOWN_MOVES[key];
    return {
      name: key,
      power: k.power,
      accuracy: k.accuracy,
      pp: k.pp ?? defaultPpForPower(k.power),
      priority: k.priority || 0,
      type: { name: k.type },
      damage_class: { name: k.category },
      target: { name: 'selected-pokemon' },
      stat_changes: [],
      meta: { ailment: { name: 'none' }, ailment_chance: 0, healing: 0, crit_rate: 0, stat_chance: 0 }
    };
  }

  // Inferência dinâmica refinada por palavras-chave
  let type = 'normal';
  let category = 'physical';
  let power = 65;
  let accuracy = 95;

  if (/water|hydro|surf|bubble|scald|aqua|cascade|ocean|brine|liquidation|flip-turn|wave/.test(key)) { type = 'water'; category = 'special'; power = 75; }
  else if (/fire|flame|ember|blast|heat|burn|pyro|lava|inferno|blaze|magma|torch|incinerate/.test(key)) { type = 'fire'; category = 'special'; power = 80; }
  else if (/thunder|volt|spark|zap|electric|electro|shock|lightning|nuzzle|overdrive/.test(key)) { type = 'electric'; category = 'special'; power = 80; }
  else if (/leaf|vine|seed|solar|grass|grassy|petal|spore|bloom|forest|wood|branch|absorb/.test(key)) { type = 'grass'; category = 'special'; power = 75; }
  else if (/ice|frost|blizzard|freeze|snow|glacier|icicle|cold|aurora|haze|mist|chilly/.test(key)) { type = 'ice'; category = 'special'; power = 75; }
  else if (/karate|punch|kick|cross|close|combat|dynamic|force|strike|fist|aura|hammer|seismic|counter|submission|jump/.test(key)) { type = 'fighting'; category = 'physical'; power = 80; }
  else if (/sludge|poison|acid|toxic|venom|miasma|gunk|belch/.test(key)) { type = 'poison'; category = 'special'; power = 75; }
  else if (/earth|mud|dig|sand|ground|quake|fissure|land|bone|bonemerang|precipice|horse/.test(key)) { type = 'ground'; category = 'physical'; power = 85; }
  else if (/fly|wing|air|gust|brave|aerial|bounce|roost|sky|feather|acrobatics|hurricane|beak|oblivion|ascent/.test(key)) { type = 'flying'; category = 'physical'; power = 75; }
  else if (/psy|zen|mind|future|confuse|psychic|teleport|brain|esper|prismatic|photon/.test(key)) { type = 'psychic'; category = 'special'; power = 80; }
  else if (/bug|leech|signal|megahorn|x-scissor|pin|swarm|sting|pollen|infestation|u-turn|uturn|pounce/.test(key)) { type = 'bug'; category = 'physical'; power = 75; }
  else if (/rock|stone|smack|ancient|gem|boulder|slide|salt|meteor|accelerock/.test(key)) { type = 'rock'; category = 'physical'; power = 75; }
  else if (/shadow|ghost|night-shade|spook|phantom|hex|curse|poltergeist|astral|astonish|spirit|infernal/.test(key)) { type = 'ghost'; category = 'special'; power = 75; }
  else if (/dragon|draco|outrage|twister|wyrm|clanging|eternabeam|spacial|glaive/.test(key)) { type = 'dragon'; category = 'physical'; power = 90; }
  else if (/dark|bite|crunch|foul|thief|snarl|payback|knock|sucker|evil|wicked|taunt|nasty|brutal|lariat/.test(key)) { type = 'dark'; category = 'physical'; power = 75; }
  else if (/iron|steel|metal|flash|bullet|gyro|gear|magnet|behemoth|sunsteel|doom|gigaton|spin-out/.test(key)) { type = 'steel'; category = 'physical'; power = 80; }
  else if (/moon|dazzling|play-rough|fairy|charm|disarming|draining-kiss|pixie|sparkling|fleur|sweet-kiss|geomancy/.test(key)) { type = 'fairy'; category = 'special'; power = 75; }

  return {
    name: key,
    power,
    accuracy,
    pp: defaultPpForPower(power),
    priority: 0,
    type: { name: type },
    damage_class: { name: category },
    target: { name: 'selected-pokemon' },
    stat_changes: [],
    meta: { ailment: { name: 'none' }, ailment_chance: 0, healing: 0, crit_rate: 0, stat_chance: 0 }
  };
}

/**
 * PP inicial de um golpe sem I/O (usado ao gerar golpes de um Pokémon novo).
 */
function getMovePpSync(idOrName) {
  const key = normalizeMoveKey(idOrName);
  const status = buildStatusMoveData(key);
  if (status) return status.pp;
  const known = KNOWN_MOVES[key];
  if (known) return known.pp ?? defaultPpForPower(known.power);
  return defaultPpForPower(65);
}

/**
 * Busca dados de uma habilidade
 */
async function getAbility(idOrName) {
  const key = String(idOrName).toLowerCase();
  const cacheKey = `ability:${key}`;
  return fetchWithCache(`${POKEAPI_BASE}/ability/${key}`, cacheKey);
}

/**
 * Busca lista de Pokémon de uma geração
 */
async function getGeneration(id) {
  const cacheKey = `generation:${id}`;
  return fetchWithCache(`${POKEAPI_BASE}/generation/${id}`, cacheKey);
}

/**
 * Retorna um ID aleatório de Pokémon com base na raridade
 */
const BANNED_POKEMON_IDS = new Set([483, 484, 486, 487, 493, 718, 720, 800, 890]);

function getRandomPokemonId(rarity = 'comum') {
  const ranges = {
    comum: { min: 1, max: 151, weight: 50 },
    incomum: { min: 1, max: 386, weight: 30 },
    raro: { min: 1, max: 493, weight: 15 },
    epico: { min: 1, max: 649, weight: 4 },
    ultra_raro: { min: 1, max: 898, weight: 0.8 },
    lendario: { ids: [144,145,146,150,243,244,245,249,250,377,378,379,380,381,382,383,384,480,481,482,485,488,638,639,640,641,642,643,644,645,646,716,717,772,773,785,786,787,788,789,790,791,792,888,889,894,895,896,897,898], weight: 0.15 },
    mitico: { ids: [151,251,385,386,489,490,491,492,494,647,648,649,719,721,801,802,807,808,809,891,892,893,898], weight: 0.05 }
  };

  const range = ranges[rarity] || ranges.comum;
  if (range.ids) {
    const validIds = range.ids.filter(id => !BANNED_POKEMON_IDS.has(id));
    return validIds[Math.floor(Math.random() * validIds.length)];
  }
  let picked = Math.floor(Math.random() * (range.max - range.min + 1)) + range.min;
  while (BANNED_POKEMON_IDS.has(picked)) {
    picked = Math.floor(Math.random() * (range.max - range.min + 1)) + range.min;
  }
  return picked;
}

// Mapas de raridade autênticos por speciesId
const MYTHICAL_IDS = new Set([
  151, 251, 385, 386, 489, 490, 491, 492, 493, 494, 647, 648, 649,
  719, 720, 721, 801, 802, 807, 808, 809, 891, 892, 893, 1025
]);

const LEGENDARY_IDS = new Set([
  144, 145, 146, 150, 243, 244, 245, 249, 250, 377, 378, 379, 380, 381, 382, 383, 384,
  480, 481, 482, 483, 484, 485, 486, 487, 488, 638, 639, 640, 641, 642, 643, 644, 645, 646,
  716, 717, 718, 772, 773, 785, 786, 787, 788, 789, 790, 791, 792, 793, 794, 795, 796, 797, 798, 799,
  800, 803, 804, 805, 806, 888, 889, 890, 894, 895, 896, 897, 898, 905, 1001, 1002, 1003, 1004, 1007, 1008,
  1014, 1015, 1016, 1017, 1020, 1021, 1022, 1023, 1024
]);

const ULTRA_RARE_IDS = new Set([
  3, 6, 9, 59, 65, 68, 76, 94, 130, 131, 142, 143, 149,
  154, 157, 160, 208, 212, 230, 248, 254, 257, 260, 282, 289, 306, 350, 373, 376,
  389, 392, 395, 445, 448, 460, 461, 462, 463, 464, 465, 466, 467, 468, 469, 470, 471, 472, 473, 474, 475, 476, 477, 478, 479, 530, 635, 636, 637,
  652, 655, 658, 706, 724, 727, 730, 784, 812, 815, 818, 887, 908, 911, 914, 998, 1018, 1019
]);

const EPIC_IDS = new Set([
  18, 31, 34, 36, 38, 45, 57, 62, 71, 73, 78, 80, 85, 87, 89, 91, 97, 99, 101, 103, 105, 110, 112, 115, 117, 119, 121, 122, 123, 124, 125, 126, 127, 128, 134, 135, 136, 139, 141,
  169, 171, 181, 184, 186, 189, 196, 197, 210, 214, 217, 221, 224, 227, 229, 232, 233, 237, 241, 242,
  267, 269, 272, 275, 277, 279, 292, 295, 297, 302, 303, 308, 310, 319, 321, 323, 326, 330, 332, 334, 335, 336, 342, 344, 346, 348, 354, 356, 358, 359, 362, 365, 368,
  398, 407, 409, 411, 414, 416, 419, 421, 424, 426, 429, 430, 432, 435, 437, 441, 442, 450, 452, 454, 457, 700
]);

const RARE_IDS = new Set([
  2, 5, 8, 17, 25, 26, 30, 33, 35, 39, 40, 42, 44, 47, 49, 51, 53, 55, 58, 61, 64, 66, 67, 70, 72, 74, 75, 77, 79, 82, 83, 84, 86, 88, 90, 92, 93, 95, 96, 98, 100, 102, 104, 106, 107, 108, 109, 111, 113, 114, 116, 118, 120, 129, 133, 137, 138, 140, 147, 148,
  153, 156, 159, 170, 176, 178, 180, 182, 185, 188, 190, 192, 193, 195, 198, 200, 202, 203, 205, 207, 209, 211, 213, 215, 216, 219, 220, 222, 223, 225, 226, 228, 230, 234, 236, 238, 239, 240, 246, 247,
  253, 256, 259, 266, 268, 271, 274, 281, 284, 286, 288, 291, 294, 301, 305, 317, 320, 325, 329, 338, 340, 352, 355, 357, 361, 364, 367, 371, 372, 374, 375,
  388, 391, 394, 397, 400, 402, 404, 413, 423, 428, 443, 444
]);

const UNCOMMON_IDS = new Set([
  1, 4, 7, 12, 15, 20, 22, 24, 28, 37, 52, 54, 56, 60, 69, 81,
  152, 155, 158, 252, 255, 258, 387, 390, 393, 495, 498, 501, 651, 654, 657, 722, 725, 728, 810, 813, 816, 906, 909, 912
]);

/**
 * Determina a raridade de um Pokémon pelo ID ou Nome (incluindo formas como "giratina-altered")
 */
function getPokemonRarity(speciesId) {
  let numId = Number(speciesId);

  if (isNaN(numId) && speciesId) {
    const cleanStr = String(speciesId).toLowerCase().trim();
    
    // Tenta buscar ID local da espécie
    try {
      const local = localPokeApi.getPokemon(cleanStr);
      if (local && local.id) {
        numId = local.id;
      }
    } catch (e) {}

    if (isNaN(numId)) {
      // Buscar espécie base (ex: "giratina-altered" -> "giratina")
      const baseName = cleanStr.split('-')[0];
      try {
        const baseLocal = localPokeApi.getPokemon(baseName);
        if (baseLocal && baseLocal.id) {
          numId = baseLocal.id;
        }
      } catch (e) {}
    }
  }

  if (!isNaN(numId)) {
    if (MYTHICAL_IDS.has(numId)) return 'mitico';
    if (LEGENDARY_IDS.has(numId)) return 'lendario';
    if (ULTRA_RARE_IDS.has(numId)) return 'ultra_raro';
    if (EPIC_IDS.has(numId)) return 'epico';
    if (RARE_IDS.has(numId)) return 'raro';
    if (UNCOMMON_IDS.has(numId)) return 'incomum';

    if (numId > 900) return 'epico';
    if (numId > 600) return 'raro';
    if (numId > 150) return 'incomum';
    return 'comum';
  }

  // Fallback por nome (regex) para strings de espécies/formas lendárias e míticas
  const lowerName = String(speciesId).toLowerCase();
  if (/arceus|mewtwo|mew|celebi|jirachi|deoxys|phione|manaphy|darkrai|shaymin|victini|keldeo|meloetta|genesect|diancie|hoopa|volcanion|magearna|marshadow|zeraora|meltan|melmetal|zarude|calyrex|pecharunt/.test(lowerName)) {
    return 'mitico';
  }
  if (/articuno|zapdos|moltres|raikou|entei|suicune|lugia|ho-oh|regirock|regice|registeel|latias|latios|kyogre|groudon|rayquaza|uxie|mesprit|azelf|dialga|palkia|heatran|regigigas|giratina|cresselia|cobalion|terrakion|virizion|tornadus|thundurus|reshiram|zekrom|landorus|kyurem|xerneas|yveltal|zygarde|tapu|solgaleo|lunala|nihilego|buzzwole|pheromosa|xurkitree|celesteela|kartana|guzzlord|necrozma|poipole|naganadel|stakataka|blacephalon|zamazenta|zacian|eternatus|kubfu|urshifu|regieleki|regidrago|glastrier|spectrier|enamorus|ting-lu|chien-pao|wo-chien|chi-yu|koraidon|miraidon|terapagos/.test(lowerName)) {
    return 'lendario';
  }

  return 'comum';
}



/**
 * Calcula os stats reais de um Pokémon com base em base stats, IVs, EVs, level e nature
 */
function calculateStats(baseStats, ivs, evs, level, nature) {
  const natureModifiers = {
    hardy: {}, lonely: { atk: 1.1, def: 0.9 }, brave: { atk: 1.1, spe: 0.9 },
    adamant: { atk: 1.1, spa: 0.9 }, naughty: { atk: 1.1, spd: 0.9 },
    bold: { def: 1.1, atk: 0.9 }, docile: {}, relaxed: { def: 1.1, spe: 0.9 },
    impish: { def: 1.1, spa: 0.9 }, lax: { def: 1.1, spd: 0.9 },
    timid: { spe: 1.1, atk: 0.9 }, hasty: { spe: 1.1, def: 0.9 },
    serious: {}, jolly: { spe: 1.1, spa: 0.9 }, naive: { spe: 1.1, spd: 0.9 },
    modest: { spa: 1.1, atk: 0.9 }, mild: { spa: 1.1, def: 0.9 },
    quiet: { spa: 1.1, spe: 0.9 }, bashful: {}, rash: { spa: 1.1, spd: 0.9 },
    calm: { spd: 1.1, atk: 0.9 }, gentle: { spd: 1.1, def: 0.9 },
    sassy: { spd: 1.1, spe: 0.9 }, careful: { spd: 1.1, spa: 0.9 }, quirky: {}
  };

  const mods = natureModifiers[nature] || {};

  // Fórmula oficial de HP (Shedinja, base HP 1, tem sempre 1 de HP máximo)
  const hp = baseStats.hp === 1 ? 1 : Math.floor(((2 * baseStats.hp + ivs.hp + Math.floor(evs.hp / 4)) * level) / 100) + level + 10;

  // Fórmula oficial de outros stats
  const calcStat = (base, iv, ev, statKey) => {
    const raw = Math.floor(((2 * base + iv + Math.floor(ev / 4)) * level) / 100) + 5;
    const mod = mods[statKey] || 1.0;
    return Math.floor(raw * mod);
  };

  return {
    hp,
    atk: calcStat(baseStats.attack, ivs.atk, evs.atk, 'atk'),
    def: calcStat(baseStats.defense, ivs.def, evs.def, 'def'),
    spa: calcStat(baseStats.special_attack, ivs.spa, evs.spa, 'spa'),
    spd: calcStat(baseStats.special_defense, ivs.spd, evs.spd, 'spd'),
    spe: calcStat(baseStats.speed, ivs.spe, evs.spe, 'spe')
  };
}

/**
 * Gera IVs aleatórios (0-31)
 */
function generateIVs(isAlpha = false) {
  const roll = () => Math.floor(Math.random() * 32);
  const ivs = { hp: roll(), atk: roll(), def: roll(), spa: roll(), spd: roll(), spe: roll() };
  // Alpha Pokémon têm pelo menos 3 IVs perfeitos
  if (isAlpha) {
    const stats = ['hp', 'atk', 'def', 'spa', 'spd', 'spe'];
    const perfect = stats.sort(() => Math.random() - 0.5).slice(0, 3);
    perfect.forEach(s => ivs[s] = 31);
  }
  return ivs;
}

/**
 * Gera EVs iniciais (todos 0 para Pokémon selvagens)
 */
function generateEVs() {
  return { hp: 0, atk: 0, def: 0, spa: 0, spd: 0, spe: 0 };
}

/**
 * Retorna uma natureza aleatória
 */
function getRandomNature() {
  const natures = ['hardy','lonely','brave','adamant','naughty','bold','docile','relaxed','impish','lax',
    'timid','hasty','serious','jolly','naive','modest','mild','quiet','bashful','rash',
    'calm','gentle','sassy','careful','quirky'];
  return natures[Math.floor(Math.random() * natures.length)];
}

/**
 * Formata o nome do Pokémon para exibição
 */
function formatPokemonName(name) {
  if (!name) return 'Pokémon Desconhecido';
  let cleanName = String(name);
  if (cleanName.startsWith('pokemon-')) {
    const id = cleanName.replace('pokemon-', '');
    if (SPECIAL_FORM_MAP[id]) {
      cleanName = SPECIAL_FORM_MAP[id].name;
    }
  }
  return cleanName.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
}

/**
 * Traduz tipos de Pokémon para português
 */
const TYPE_PT = {
  normal: 'Normal', fire: 'Fogo', water: 'Água', electric: 'Elétrico',
  grass: 'Planta', ice: 'Gelo', fighting: 'Lutador', poison: 'Veneno',
  ground: 'Terra', flying: 'Voador', psychic: 'Psíquico', bug: 'Inseto',
  rock: 'Pedra', ghost: 'Fantasma', dragon: 'Dragão', dark: 'Sombrio',
  steel: 'Metálico', fairy: 'Fada', stellar: 'Estelar', unknown: '???'
};

/**
 * Traduz naturezas para português
 */
const NATURE_PT = {
  hardy: 'Forte', lonely: 'Solitário', brave: 'Corajoso', adamant: 'Firme',
  naughty: 'Travesso', bold: 'Ousado', docile: 'Dócil', relaxed: 'Relaxado',
  impish: 'Malicioso', lax: 'Preguiçoso', timid: 'Tímido', hasty: 'Apressado',
  serious: 'Sério', jolly: 'Alegre', naive: 'Ingênuo', modest: 'Modesto',
  mild: 'Suave', quiet: 'Quieto', bashful: 'Acanhado', rash: 'Impulsivo',
  calm: 'Calmo', gentle: 'Gentil', sassy: 'Atrevido', careful: 'Cuidadoso', quirky: 'Peculiar'
};

/**
 * Emojis de raridade
 */
const RARITY_EMOJI = {
  comum: '⚪', incomum: '🟢', raro: '🔵', epico: '🟣',
  ultra_raro: '🟠', lendario: '🟡', lendario_raro: '🟡', mitico: '✨'
};

/**
 * Emojis de tipos
 */
const TYPE_EMOJI = {
  normal: '⬜', fire: '🔥', water: '💧', electric: '⚡',
  grass: '🌿', ice: '❄️', fighting: '🥊', poison: '☠️',
  ground: '🌍', flying: '🌬️', psychic: '🔮', bug: '🐛',
  rock: '🪨', ghost: '👻', dragon: '🐉', dark: '🌑',
  steel: '⚙️', fairy: '🌸', stellar: '⭐', unknown: '❓'
};

const MAX_POKEMON_ID = 1025;

function getSpriteUrl(speciesId, isShiny = false) {
  try {
    const localPath = localPokeApi.getSpritePath(speciesId, { shiny: isShiny, artwork: false });
    if (localPath) return localPath;
  } catch (e) {}
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${isShiny ? 'shiny/' : ''}${speciesId}.png`;
}

function getOfficialArtUrl(speciesId, isShiny = false) {
  try {
    const localPath = localPokeApi.getSpritePath(speciesId, { shiny: isShiny, artwork: true });
    if (localPath) return localPath;
  } catch (e) {}
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${isShiny ? 'shiny/' : ''}${speciesId}.png`;
}

export {
  getPokemon, getPokemonSpecies, getEvolutionChain, getMove, getMovePpSync, getAbility, getGeneration,
  getRandomPokemonId, getPokemonRarity, getSpriteUrl, getOfficialArtUrl,
  calculateStats, generateIVs, generateEVs, getRandomNature, formatPokemonName,
  TYPE_PT, NATURE_PT, RARITY_EMOJI, TYPE_EMOJI, MAX_POKEMON_ID,
  MYTHICAL_IDS, LEGENDARY_IDS, ULTRA_RARE_IDS, EPIC_IDS, RARE_IDS, UNCOMMON_IDS
};
