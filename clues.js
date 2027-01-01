// Each row follows the textbook order within one exercise.
const clues = [
  [
    "writing · film company|translation · meaning|storm · waves|doctors · duty|maintain · vehicle|ideas · weave|for a pianist|get · in|with international peers|will be · proficiency",
    "Internet · mobile devices|paying attention · easily get|entrance examination · university|dad · leisure time|too much · on teachers|investors · guarantee|trees · soil",
    "contact with old friends|people sitting next to each other|be · in social media|on their tasks|likes · comments|from strangers|yield to · social networks|live in · fear|popularity · falls apart|did not · would",
    "virtual reality · wore|elderly people · their children|can be · in a month|map · across the table|music · dancing · lights|limited space · new items|thorough · mass market|toward · poverty"
  ],
  [
    "tropical rainforests|manager · take charge|cooking · cleaning · elderly|police car · roads|despite · project|economic · growth|only a plan · hard work|icebreaker · period|both digital and physical|elderly people · take care",
    "relations · hostility|ourselves with|boss · advice|production · should not be|insurance · look into|services · quality variance|widely · media|what we have learned",
    "trade · other states|many · ship construction|Zheng He as commander|voyages · impressive|spices · ivory · animals|trade · rulers|states · emperor|influence · world|friendly ties|ocean · history",
    "their own learning|festival · occasion|have · China for years|events · every day|train · containers|from the port|curiosity · space station|double room · friend"
  ],
  [
    "nine-year · education|has been · leaving|standards · include more|business · growth|losses · gains|in pain|unwilling to accept advice|cars · entrance|interpreted · variety|chief · stony ground",
    "company · year|ourselves · guilt|agreement · terms|eyes · mind|accidents · speed|honest · society|measures · development|signs · attention|lines · within one week",
    "things of daily life|powers · well-being|your mind · routine|daily · deal with|by · outdoors|enhance · possibilities|learning a new · downtime|yourself in|restrictions · increase|you with · freedom",
    "less than · dream job|sometimes · challenging|air · smell|milk · bread|buy · save money|their ideas|foods · flavors|exercise · bad sleep"
  ],
  [
    "measuring · how much|for the lead|commuter trains · fairly|whether · to lower|company · sale|effects · climate|passing · exam|program · stopped|pleasant · travelers|interest in the arts",
    "law · police|packed · new home|selling · museum|magical · real world|job-seekers · fair|Roman · wealth|without · complaint|terror attacks|spiritual hunger",
    "the · that|a sense of joy|mind · attitude|rewards · material gain|from thinking|about bad things|help · from others|with work · switch jobs|plans · challenges|hit · help",
    "rise · increase|couldn’t · hugging|will · spend time|spent · 10 years|project · can’t wait|unfamiliar environment|teacher · will be|meets · will of the people"
  ],
  [
    "decline · reversed|mapping out · development|laboratories · conditions|phone · pocket|meeting · development|drought · loss|Lushan Mountain|blur · between|waves · 10-story|patterns · values",
    "Hua Tuo · physician|savings · uncertainty|boundless ocean|trust · relationship|soon passed|punishment · disobeyed|overcome · many",
    "marked · satellite|growth · technology|created · implement|largest · complex|into space|orbit · entered|with the Tianhe core module|forward with|interest · young people|devote · cause",
    "studies abroad · local culture|controversies|people in rural areas|teachers · dedicate|explosion · mine|protect · ones you love|sheer number of apps|water resources"
  ],
  [
    "clothes · in need|downward · financial life|test your · goals|bankrupt · employees|wages · luxuries|unwanted contact|with · local rules|lost · title|in China · tea|renew · extension",
    "years · experience|against him · crime|boys · grow|made some · method|hunger · puppies|president · crackdown|truth and",
    "with traditional wisdom|savings rate · has|fitness · gymnasium|loans · salary|guarantees|new technology|be · to the development|economic growth|debts · repaying|easily · by",
    "refrigerator · clothes|fifth place|start-up sum|extinction|disappeared|62 percent|friends · support|waste · taken away"
  ]
].map(unit => unit.map(row => row.split("|")));
