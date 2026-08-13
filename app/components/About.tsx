import Image from "next/image";

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-t border-line py-24 md:py-32"
    >
      {/* Newspaper texture: German press clippings laid faintly behind the
          section head + year block, archive feel */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[30rem] select-none md:h-[40rem]"
      >
        <div className="absolute inset-y-0 left-0 w-1/2">
          <Image
            src="/images/press/press-01.webp"
            alt=""
            fill
            sizes="50vw"
            className="object-cover opacity-[0.13] grayscale"
          />
        </div>
        <div className="absolute inset-y-0 right-0 w-1/2">
          <Image
            src="/images/press/press-02.webp"
            alt=""
            fill
            sizes="50vw"
            className="object-cover opacity-[0.13] grayscale"
          />
        </div>
        {/* Fade the texture into the cream ground so text stays crisp */}
        <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-transparent to-ink" />
      </div>

      <div className="section-shell relative">
        <p className="eyebrow">About SaeDuRe</p>
        <h2 className="mt-4 font-serif text-3xl font-bold md:text-5xl">
          ㈜새두레의 뿌리
        </h2>

        {/* 1974 한두레 → 2025 새두레 year contrast */}
        <div className="mt-14 flex flex-wrap items-end gap-x-10 gap-y-8 border-b border-line pb-14 md:mt-20 md:gap-x-16 md:pb-20">
          <div>
            <p className="font-serif text-6xl font-bold leading-none text-paper md:text-8xl">
              1974
            </p>
            <p className="mt-4 text-sm tracking-[0.2em] text-paper-dim">
              놀이패 한두레
            </p>
          </div>
          <span
            aria-hidden
            className="mb-10 hidden h-px w-16 bg-line-strong sm:block md:w-24"
          />
          <div>
            <p className="font-serif text-6xl font-bold leading-none text-brand md:text-8xl">
              2025
            </p>
            <p className="mt-4 text-sm tracking-[0.2em] text-paper-dim">
              ㈜새두레
            </p>
          </div>
        </div>

        <div className="mt-16 grid gap-16 md:mt-20 lg:grid-cols-12 lg:gap-14">
          {/* Narrative */}
          <div className="lg:col-span-7">
            <div className="space-y-6 text-base leading-loose text-paper-dim md:text-lg">
              <p>
                ㈜새두레는 2025년 3월 10일 설립된 새로운 문화기업입니다. 그러나
                그 뿌리는 1970년대 한국 청년문화와 민중문화운동의 한가운데에서
                새로운 예술적 실험을 펼쳤던 놀이패 한두레에 닿아 있습니다.
              </p>
              <p>
                ㈜새두레의 이사장인 작곡가 이종구 교수는 1974년 당시 한국
                청년문화의 새로운 흐름을 만들어가던 김지하, 이애주, 유홍준,
                김민기, 채희완, 임진택 선생 등과 함께 활동하며, 기존의 예술
                형식과 사회적 현실의 경계를 넘어 새로운 문화의 가능성을
                모색했습니다. 그것은 단순한 예술 활동을 넘어, 우리 시대의 삶과
                역사, 그리고 한국인의 문화적 정체성을 새로운 예술언어로
                표현하려는 하나의 문화적 실험이었습니다.
              </p>
            </div>

            <p className="my-12 border-l-2 border-brand pl-6 font-serif text-2xl font-bold leading-snug text-paper md:my-14 md:text-3xl">
              그로부터 반세기가 흘렀습니다.
            </p>

            <div className="space-y-6 text-base leading-loose text-paper-dim md:text-lg">
              <p>
                그 사이 아날로그의 시대를 지나 디지털 문명으로 전환되었고, 이제
                인공지능(AI), 확장현실(XR), 홀로그램, 실시간 3D, 공간컴퓨팅과
                같은 새로운 기술이 인간의 창작 방식과 문화의 지평을 빠르게
                변화시키고 있습니다. 예술은 더 이상 하나의 무대와 하나의 매체
                안에 머물지 않으며, 현실과 가상, 인간과 기술, 역사와 미래가
                서로 만나 새로운 문화적 경험을 만들어가는 시대에 들어섰습니다.
              </p>
              <p className="font-medium text-paper">
                ㈜새두레는 바로 이 시대적 전환점에서 출범했습니다.
              </p>
              <p>
                과거 한두레가 당대의 새로운 문화적 실험을 통해 시대의 변화를
                예술적으로 담아내고자 했다면, 오늘의 새두레는 그 정신을 AI와
                XR, 디지털 기술과 미래의 문화예술로 확장하고자 합니다.
              </p>
              <p>
                그러나 새두레가 지향하는 것은 기술 그 자체가 아닙니다. 기술은
                새로운 문화적 상상력을 구현하기 위한 수단이며, 그 중심에는
                언제나 인간과 역사, 예술과 문화가 있어야 한다고 믿습니다.
              </p>
              <p>
                새두레는 대한민국의 역사와 문화유산, 그리고 그 안에 축적된
                한국인의 창조적 정신을 새로운 시대의 예술언어로 재해석하고자
                합니다. 전통과 첨단기술, 역사와 미래, 예술과 과학이 서로 만나
                새로운 공연예술과 문화콘텐츠를 창조하는 것, 그것이 새두레가
                추구하는 길입니다.
              </p>
            </div>

            <div className="mt-14 border-t border-line pt-10 md:mt-16">
              <p className="max-w-xl font-serif text-xl font-bold leading-relaxed text-paper md:text-2xl">
                한두레에서 시작된 문화적 정신을 오늘의 디지털 문명 위에 다시
                세우고, 대한민국의 역사와 문화유산을 세계와 공유할 수 있는
                미래의 문화콘텐츠로 창조하는 것.
              </p>
              <p className="mt-6 text-base leading-relaxed text-paper-dim md:text-lg">
                이것이 새두레가 새롭게 이어가고자 하는{" "}
                <span className="font-semibold text-gold">
                  &lsquo;두레&rsquo;의 정신
                </span>
                입니다.
              </p>
            </div>
          </div>

          {/* Archival imagery — lg에서는 왼쪽 텍스트 높이에 맞춰 늘어남 */}
          <div className="lg:col-span-5">
            <div className="grid gap-10 sm:grid-cols-2 lg:flex lg:h-full lg:flex-col">
              <figure className="lg:flex lg:flex-1 lg:flex-col">
                <div className="relative aspect-[3/4] overflow-hidden border border-line bg-ink-soft lg:aspect-auto lg:min-h-[18rem] lg:flex-1">
                  <Image
                    src="/images/people/people-01.webp"
                    alt="악기들이 놓인 연습실을 배경으로 정면을 바라보는 이종구 교수의 인물 사진"
                    fill
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-3 text-base leading-relaxed text-paper-dim">
                  ㈜새두레 이사장, 작곡가 이종구 교수
                </figcaption>
              </figure>

              <figure>
                <div className="relative aspect-[1414/1223] overflow-hidden border border-line bg-ink-soft">
                  <Image
                    src="/images/press/press-02.webp"
                    alt="1992년 독일 바덴 국립극장에서 공연된 이종구 오페라 '귀향하는 여인들'을 호평한 독일 신문 기사"
                    fill
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-3 text-base leading-relaxed text-paper-dim">
                  이종구 오페라 《귀향하는 여인들》 독일 바덴 국립극장 공연을
                  다룬 현지 신문 기사, 1992
                </figcaption>
              </figure>

              <figure className="sm:col-span-2 lg:flex lg:flex-1 lg:flex-col">
                <div className="relative aspect-[16/10] overflow-hidden border border-line bg-ink-soft lg:aspect-auto lg:min-h-[14rem] lg:flex-1">
                  <Image
                    src="/images/performance/performance-02.webp"
                    alt="태극 문양 휘장과 흰 천막 무대 앞에서 한복 차림의 무용수들이 팔을 벌려 군무를 펼치는 공연 장면"
                    fill
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 90vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-3 text-base leading-relaxed text-paper-dim">
                  마당의 정신을 잇는 공연 실황
                </figcaption>
              </figure>
            </div>
          </div>
        </div>

        {/* Archive — 새두레가 걸어온 길 */}
        <div className="mt-20 border-t border-line pt-14 md:mt-24 md:pt-16">
          <p className="eyebrow">Archive</p>
          <h3 className="mt-4 font-serif text-2xl font-bold md:text-3xl">
            반세기의 기록
          </h3>
          <div className="mt-10 grid gap-8 sm:grid-cols-3">
            <figure>
              <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-line bg-ink-soft">
                <Image
                  src="/images/archive/olympics-1988.webp"
                  alt="한복을 입은 무용수가 춤추는 제24회 서울올림픽대회 폐회식 프로그램 표지, 1988년 10월 2일"
                  fill
                  sizes="(min-width: 640px) 33vw, 100vw"
                  className="object-contain"
                />
              </div>
              <figcaption className="mt-3 text-base leading-relaxed text-paper-dim">
                제24회 서울올림픽대회 폐회식 프로그램, 1988
              </figcaption>
            </figure>
            <figure>
              <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-line bg-ink-soft">
                <Image
                  src="/images/archive/haneul-1994.webp"
                  alt="동학 100주년 기념 서사총체음악 '하늘에 묻어버린 노래' 공연 포스터, 대본 김민기·이종구, 작곡 이종구, 1994년 예술의전당 오페라극장"
                  fill
                  sizes="(min-width: 640px) 33vw, 100vw"
                  className="object-contain"
                />
              </div>
              <figcaption className="mt-3 text-base leading-relaxed text-paper-dim">
                서사총체음악 《하늘에 묻어버린 노래》 포스터, 1994 예술의전당
              </figcaption>
            </figure>
            <figure>
              <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-line bg-ink-soft">
                <Image
                  src="/images/archive/score-manuscript.webp"
                  alt="국악기와 서양 악기, 신디사이저 편성이 함께 적힌 이종구 자필 오케스트라 총보"
                  fill
                  sizes="(min-width: 640px) 33vw, 100vw"
                  className="object-contain"
                />
              </div>
              <figcaption className="mt-3 text-base leading-relaxed text-paper-dim">
                이종구 자필 오케스트라 총보 — 국악과 양악, 전자악기의 만남
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
