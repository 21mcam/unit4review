# A Common Bond review activities

Activities for the "A Common Bond" / "New Immigrants Share Their Stories" test review site.
Each `.html` file is a self-contained page that is embedded in the Google Site.

| File | Site page |
|---|---|
| 9_writing_coach.html | Short Response |
| 12_text_features.html | Text Features & Video |
| 10_evidence_finder.html | Finding Evidence |
| 1_grammar_review.html | Grammar Review |
| 3_vocab_match.html | Vocabulary |
| 2_practice_test.html | Practice Test 1 |
| 2b_practice_test_2.html | Practice Test 2 |
| 6_millionaire.html | Early Finishers: Trivia |
| 5_crossword.html | Early Finishers: Crossword |
| 8_wordsearch.html | Early Finishers: Word Search |
| 11_who_said_it.html | Early Finishers: Who Said It? |
| 7_sequence.html | Early Finishers: Sequence Builder |
| 13_sort_compare.html | Article or Documentary? sorting game |

## Recording results

Practice tests, Vocabulary Match, and the sorting game send results to a Google Sheet through Google Apps Script.

1. In the results sheet, open Extensions > Apps Script and paste in `apps_script.gs`.
2. Deploy as a Web app (Execute as: Me, Who has access: Anyone).
3. Paste the Web app URL into `config.js`.

Practice tests record name, period, test, score, percent, missed questions, every answer, and the written response.
