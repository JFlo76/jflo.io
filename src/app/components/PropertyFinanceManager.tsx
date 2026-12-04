'use client'
import Image from 'next/image';
import { robotoCondensed } from '@/app/fonts'

// Tailwind class objects
const container = 'w-full flex flex-col items-center';
const innerContainer = 'flex flex-col px-4 lg:px-20 text-lg container';
const header = 'flex flex-col w-full mt-4 mb-4 lg:mt-16 lg:mb-16';
const mainTitle = `text-6xl font-bold mb-2 uppercase ${robotoCondensed.className}`;
const section = 'flex flex-col lg:flex-row lg:items-start w-full mb-8 lg:mb-16';
const sectionReverse = 'flex flex-col lg:flex-row-reverse lg:items-start w-full mb-8 lg:mb-16';
const halfImage = 'mb-4 rounded-lg w-[100%] lg:max-w-[50%] object-contain aspect-auto';
const halfImageLeft = `${halfImage} lg:mr-8`;
const halfImageRight = `${halfImage} lg:ml-8`;
const fullImage = 'mb-4 rounded-lg w-full object-contain aspect-auto';
const sectionTitle = `text-4xl font-bold mb-2 uppercase ${robotoCondensed.className}`;
const paragraph = 'md:text-base lg:text-xl mb-4';

const halfSizes = '(max-width: 1024px) 100vw, 50vw';
const fullSizes = '(max-width: 1536px) 100vw, 1376px';

export default function PropertyFinanceManager() {
    return (
        <div className={container}>
            <div className={innerContainer}>
                <header className={header}>
                    <h2 className={mainTitle}>Property &amp; Finance Manager</h2>
                    <p>
                        <span className="me-4"><b>Role</b>: Designer &amp; Developer</span>
                        <b>Toolkit</b>: Electron, Node.js, SQLite, Claude API, Chart.js, Web Awesome
                    </p>
                </header>

                <section className={section}>
                    <Image
                        className={halfImageLeft}
                        src='/images/property-finance/pfm-dashboard@2x.webp'
                        alt='Dashboard showing spending by category and recent transactions'
                        sizes={halfSizes}
                        width={1480}
                        height={540}
                    />
                    <article>
                        <h2 className={sectionTitle}>Why I Built It</h2>
                        <p className={paragraph}>
                            I built this app for a family member who owns a rental property. Their personal and rental money ran
                            through the same bank accounts, and every month meant a stack of statements, a spreadsheet, and a lot
                            of guessing about which charges belonged to the house. Tax season was worse.
                        </p>
                        <p className={paragraph}>
                            Off-the-shelf tools were either built for big property managers or wanted full access to their bank
                            accounts. I wanted something simple that kept their financial data on their own computer, so I
                            designed and built it myself.
                        </p>
                    </article>
                </section>

                <section className='flex flex-col w-full mb-8 lg:mb-16'>
                    <h2 className={sectionTitle}>What It Does</h2>
                    <p className={paragraph}>
                        It&apos;s a desktop app. You drop in a bank statement, and it sorts every transaction into personal or
                        rental categories, flags what&apos;s tax deductible, and turns it all into budgets, a profit &amp; loss
                        statement, and a monthly owner report. I started with the problems that were costing the most time and
                        added features one at a time as real needs came up, from budgets to maintenance reminders.
                    </p>
                </section>

                <section className={sectionReverse}>
                    <Image
                        className={halfImageRight}
                        src='/images/property-finance/pfm-expenses@2x.webp'
                        alt='Expense list with AI-assigned categories and confidence'
                        sizes={halfSizes}
                        width={1480}
                        height={812}
                    />
                    <article>
                        <h2 className={sectionTitle}>AI Categorization, Privacy First</h2>
                        <p className={paragraph}>
                            Sorting hundreds of transactions by hand was the biggest chore, so that&apos;s where I started. I used
                            the Claude API to categorize each transaction from a PDF or CSV statement. Because this is someone&apos;s
                            real financial data, I treated privacy as a design requirement from day one. Before anything leaves the
                            computer, I strip out names, account numbers, and other personal details, so only a merchant
                            description and an amount are sent.
                        </p>
                        <p className={paragraph}>
                            I also wanted the app to learn. When you correct a category, it offers to save a vendor rule, and from
                            then on that merchant is categorized locally and never sent to the API again. The more it&apos;s used,
                            the less it needs the AI at all.
                        </p>
                    </article>
                </section>

                <section className='flex flex-col w-full mb-8 lg:mb-16'>
                    <h2 className={sectionTitle}>Profit &amp; Loss</h2>
                    <p className={paragraph}>
                        Once the transactions were sorted, the next question was always &ldquo;is the rental actually making
                        money?&rdquo; I built a profit &amp; loss view that answers that for personal, rental, or combined
                        finances. For the rental, I followed the structure of the IRS Schedule E categories, so net operating
                        income, budget vs. actual, and the monthly breakdown line up with what&apos;s needed at tax time.
                    </p>
                    <Image
                        className={fullImage}
                        src='/images/property-finance/pfm-pnl@2x.webp'
                        alt='Profit and loss view with net operating income and monthly breakdown'
                        sizes={fullSizes}
                        width={1480}
                        height={812}
                    />
                </section>

                <section className='flex flex-col w-full mb-8 lg:mb-16'>
                    <h2 className={sectionTitle}>Monthly Owner Report</h2>
                    <p className={paragraph}>
                        Property managers send owners a statement every month, so I designed one. With one click, the app
                        produces a report covering rent collection, income vs. budget, trends, maintenance, and every
                        transaction, and saves it as a PDF. I put a plain-language summary at the top, like &ldquo;rent received
                        in full on the 2nd,&rdquo; so the important news is readable at a glance before any of the tables.
                    </p>
                    <Image
                        className={fullImage}
                        src='/images/property-finance/pfm-owner-report@2x.webp'
                        alt='Monthly owner report for a rental property'
                        sizes={fullSizes}
                        width={1480}
                        height={812}
                    />
                </section>

                <section className={section}>
                    <Image
                        className={halfImageLeft}
                        src='/images/property-finance/pfm-budgets@2x.webp'
                        alt='Budgets with spending progress per category'
                        sizes={halfSizes}
                        width={1480}
                        height={812}
                    />
                    <article>
                        <h2 className={sectionTitle}>Budgets</h2>
                        <p className={paragraph}>
                            I added budgets so spending could be checked during the month, not just looked back on. Each
                            category can have a monthly, quarterly, or yearly budget, or an income target like rent, and its
                            progress bar updates as new statements come in.
                        </p>
                    </article>
                </section>

                <section className={sectionReverse}>
                    <Image
                        className={halfImageRight}
                        src='/images/property-finance/pfm-maintenance@2x.webp'
                        alt='Maintenance schedule with recurring and one-off tasks'
                        sizes={halfSizes}
                        width={1480}
                        height={490}
                    />
                    <article>
                        <h2 className={sectionTitle}>Maintenance &amp; Documents</h2>
                        <p className={paragraph}>
                            Owning a rental isn&apos;t only about money. Furnace service and gutter cleaning are easy to forget
                            until they become expensive, so I added preventative maintenance schedules, one-off tasks, and a
                            contractor directory, which can also sync to Google Calendar. Receipts, leases, and insurance papers
                            attach to the expense, property, or task they belong to, so nothing gets lost in a drawer.
                        </p>
                        <p className={paragraph}>
                            Everything is stored locally in a SQLite database on their computer. Only the minimum needed for
                            each feature ever leaves the machine.
                        </p>
                    </article>
                </section>

                <section className='flex flex-col w-full mb-8 lg:mb-16'>
                    <h2 className={sectionTitle}>Companion App: Move-In / Move-Out Checklist</h2>
                    <p className={paragraph}>
                        The desktop app handles the money, but tenant turnover happens on site. Move-in and move-out
                        inspections were done on paper, which made it hard to prove the condition of a room months later.
                        So I built a phone-friendly condition checklist to go with it.
                    </p>
                    <p className={paragraph}>
                        My first version was built in AppSheet, but it was clunky to use while walking through a house, so I
                        rebuilt it as a Google Apps Script web app. The landlord walks room by room through about 150 items,
                        taps Good, Fair, Poor, or N/A, dictates notes with the phone&apos;s keyboard mic, and takes photos.
                        A &ldquo;mark the rest Good&rdquo; button speeds through rooms with no issues. Move-out inspections
                        show each item&apos;s move-in rating right next to it, which makes comparing the two simple.
                    </p>
                    <p className={paragraph}>
                        Tenants get their own private link, with no sign-in or app to install. They can review the checklist
                        and photos, sign, and report damage with their own photos until the link expires. When everyone has
                        signed, one tap creates a PDF report. All of the data, photos, and reports stay in the owner&apos;s own
                        Google Drive.
                    </p>
                    <div className='grid grid-cols-2 lg:grid-cols-4 gap-4 mt-4'>
                        {[
                            ['checklist-overview', 'Inspection overview with progress through each room'],
                            ['checklist-room', 'Room checklist with condition buttons, notes, photos, and move-in ratings'],
                            ['checklist-signatures', 'Landlord and tenant signatures with the acknowledgment text'],
                            ['checklist-tenant', 'Tenant view for reviewing the checklist and reporting damage'],
                        ].map(([name, alt]) => (
                            <Image
                                key={name}
                                className='rounded-lg w-full h-auto'
                                src={`/images/property-finance/${name}@2x.webp`}
                                alt={alt}
                                sizes='(max-width: 1024px) 50vw, 25vw'
                                width={780}
                                height={1688}
                            />
                        ))}
                    </div>
                </section>

                <section className='flex flex-col w-full mb-8 lg:mb-16'>
                    <h2 className={sectionTitle}>Next Steps</h2>
                    <p className={paragraph}>
                        Paid property management apps charge a monthly subscription for features like these. Here are the
                        ones I&apos;m considering building next, while keeping the same privacy-first approach:
                    </p>
                    <ul className={`list-disc ps-6 ${paragraph}`}>
                        <li className='mb-2'><b>Statement reconciliation</b>: compare each imported statement&apos;s beginning and ending balances with the transactions saved from it, and flag any mismatch, so a missed or doubled transaction can&apos;t slip through.</li>
                        <li className='mb-2'><b>Receipt scanning</b>: snap a photo of a receipt and read the vendor, date, and amount from it, then match it to the transaction.</li>
                        <li className='mb-2'><b>Security deposit returns</b>: track itemized deductions, the amount and date returned, and a countdown to the state&apos;s legal deadline for returning it.</li>
                        <li className='mb-2'><b>Appliance and system tracking</b>: model, install date, warranty end, and repair history for each appliance, with a hint when repairs start to cost more than replacing it.</li>
                        <li className='mb-2'><b>Repair status tracking</b>: follow each repair from requested to scheduled, done, and paid, with the cost and turnaround time for each contractor.</li>
                        <li className='mb-2'><b>Lease-triggered checklists</b>: reusable task lists that appear at set points, like 90 days before a lease ends or at move-out, covering steps such as the renewal decision, notice, make-ready, listing, inspection, and rekeying.</li>
                    </ul>
                </section>
            </div>
        </div>
    )
}
